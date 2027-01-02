#!/bin/sh
# Helper for the autopilot skill. Needs only a POSIX shell and awk (macOS, Linux, WSL, Git Bash).
set -u
LC_ALL=C
export LC_ALL

usage() {
  cat <<'EOF'
Usage: sh autopilot.sh COMMAND ... [--today YYYY-MM-DD]

Work on the Obsidian vault (VAULT is its folder):
  init VAULT [--money]                     add the starter files, never overwrites
  due VAULT [--limit N]                    concepts to recall today
  grade VAULT "Note" forgot|hard|good|easy save a recall result and the next date
                                           (--from N corrects a grade given today)
  check VAULT                              find bad ratings, dates and missing next actions
  rescale VAULT --from 7 --to 5 [--apply]  convert ratings, preview first
  spend VAULT AMOUNT CATEGORY [NOTE] [--in] log an expense, or income with --in
  budget VAULT [--month YYYY-MM]           month so far against the limits

Work without opening the vault:
  next INTERVAL GRADE [--exam DATE]        next recall date
  exam DATE --hours N --topic Name:hours:marks [--topic ...] [--days N]
  week FILE|- [--wake HH:MM] [--sleep HH:MM] [--load 60]   check a timetable
  ics FILE|- [--all]                       timetable to a calendar file, on stdout
EOF
}

die() { printf '%s\n' "$*" >&2; exit 1; }

TMP=$(mktemp -d "${TMPDIR:-/tmp}/autopilot.XXXXXX") || die "Can't create a temporary folder."
trap 'rm -rf "$TMP"' EXIT
trap 'exit 1' HUP INT TERM

# ---------- shared awk functions ----------
LIB='
function fl(x) { return (x >= 0 || x == int(x)) ? int(x) : int(x) - 1 }
function dn(y, m, d,   e, a, b, c) {
  if (m <= 2) y--
  e = fl(y / 400); a = y - e * 400
  b = int((153 * ((m + 9) % 12) + 2) / 5) + d - 1
  c = a * 365 + int(a / 4) - int(a / 100) + b
  return e * 146097 + c - 719468
}
function ds(z,   e, o, a, y, b, p, d, m) {
  z += 719468; e = fl(z / 146097); o = z - e * 146097
  a = int((o - int(o / 1460) + int(o / 36524) - int(o / 146096)) / 365)
  y = a + e * 400; b = o - (365 * a + int(a / 4) - int(a / 100))
  p = int((5 * b + 2) / 153); d = b - int((153 * p + 2) / 5) + 1
  m = p < 10 ? p + 3 : p - 9
  return sprintf("%04d-%02d-%02d", y + (m <= 2), m, d)
}
function day(s,   n) {
  if (s !~ /^[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]([T ].*)?$/) return -1
  n = dn(substr(s, 1, 4) + 0, substr(s, 6, 2) + 0, substr(s, 9, 2) + 0)
  return ds(n) == substr(s, 1, 10) ? n : -1
}
function wd(z) { return substr("SunMonTueWedThuFriSat", ((z + 4) % 7) * 3 + 1, 3) }
function mins(t,   h, m) {
  if (t !~ /^[0-9]?[0-9]:[0-9][0-9]$/) return -1
  h = t; sub(/:.*/, "", h); m = t; sub(/.*:/, "", m)
  h += 0; m += 0
  return (m > 59 || h > 24 || (h == 24 && m > 0)) ? -1 : h * 60 + m
}
function trim(s) { gsub(/^[ \t\r]+|[ \t\r]+$/, "", s); return s }
function clean(s,   a) {
  s = trim(s); a = substr(s, 1, 1)
  if (length(s) > 1 && a == substr(s, length(s), 1) && (a == "\"" || a == "\047")) s = substr(s, 2, length(s) - 2)
  return s
}
function link(s) {
  gsub(/\[\[|\]\]/, "", s); sub(/\\?\|.*/, "", s); sub(/#.*/, "", s); sub(/^.*\//, "", s)
  return tolower(trim(s))
}
function stem(p) { sub(/^.*\//, "", p); sub(/\.[mM][dD]$/, "", p); return p }
function rnd(x) { return int(x + 0.5) }
function num(x,   s) { s = sprintf("%.2f", x); sub(/\.?0+$/, "", s); return s == "-0" ? "0" : s }
function nextiv(old, g,   n) {
  if (old < 0) old = 0
  if (g == "forgot") return 1
  if (g == "hard") { n = rnd(old * 1.2); if (n < old + 1) n = old + 1 }
  else if (g == "good") n = old < 2 ? 3 : rnd(old * 2.5)
  else n = old < 2 ? 7 : rnd(old * 3.5)
  return n > 180 ? 180 : n
}
# Splits a Markdown table row into cell[1..n]; an escaped pipe stays inside its cell.
function cells(row, cell,   n, i, raw) {
  row = trim(row); if (row !~ /^\|/) return 0
  gsub(/\\\|/, "\001", row); sub(/^\|/, "", row); sub(/\|$/, "", row)
  n = split(row, raw, "|")
  for (i = 1; i <= n; i++) { cell[i] = trim(raw[i]); gsub(/\001/, "|", cell[i]) }
  return n
}
'

# ---------- options ----------
[ $# -gt 0 ] || { usage; exit 1; }
CMD=$1; shift
TODAY=$(date +%Y-%m-%d); LIMIT=10; TOPICS=; HOURS=; DAYS=0; FROM=; TO=; APPLY=0
MONTH=; EXAM=; WAKE=; SLEEP=; LOAD=60; ALL=0; MONEY=0; KIND=out
left=$#
while [ "$left" -gt 0 ]; do
  arg=$1; shift; left=$((left - 1))
  case $arg in
    --apply) APPLY=1 ;;
    --all) ALL=1 ;;
    --money) MONEY=1 ;;
    --in) KIND=in ;;
    -h|--help) usage; exit 0 ;;
    --today|--limit|--topic|--hours|--days|--from|--to|--month|--exam|--wake|--sleep|--load)
      [ "$left" -gt 0 ] || die "$arg needs a value."
      val=$1; shift; left=$((left - 1))
      case $arg in
        --today) TODAY=$val ;; --limit) LIMIT=$val ;; --hours) HOURS=$val ;;
        --days) DAYS=$val ;; --from) FROM=$val ;; --to) TO=$val ;;
        --month) MONTH=$val ;; --exam) EXAM=$val ;; --wake) WAKE=$val ;;
        --sleep) SLEEP=$val ;; --load) LOAD=$val ;;
        --topic) TOPICS="$TOPICS$val
" ;;
      esac ;;
    --*) die "Unknown option: $arg" ;;
    *) set -- "$@" "$arg" ;;
  esac
done

valid_day() { D=$1 awk "$LIB"'BEGIN { exit day(ENVIRON["D"]) < 0 || length(ENVIRON["D"]) != 10 }'; }
whole() { case $1 in ''|*[!0-9]*) return 1 ;; esac; }
valid_day "$TODAY" || die "Dates must be real and look like YYYY-MM-DD. Got: $TODAY"
whole "$LIMIT" && whole "$DAYS" && whole "$LOAD" || die "--limit, --days and --load must be whole numbers."
export TODAY LIMIT TOPICS HOURS DAYS FROM TO MONTH EXAM WAKE SLEEP LOAD ALL KIND

need() { [ "$1" -ge "$2" ] || { usage >&2; exit 1; }; }
open_vault() { [ -d "$1" ] || die "Folder not found: $1"; cd "$1" || exit 1; }

# ---------- reading and writing notes ----------
notes() { # every note except templates, attachments, money and hidden folders
  find . -type d \( -name Templates -o -name Attachments -o -name Money -o -name '.?*' \) -prune \
    -o -type f -name '*.md' "$@"
}

scan() { # path <tab> property <tab> value; lists give one line per item
  # shellcheck disable=SC2016
  notes -exec awk "$LIB"'
    function out(k, v) { gsub(/\t/, " ", v); buf[++n] = FILENAME "\t" k "\t" v }
    FNR == 1 { n = 0; key = ""; on = ($0 ~ /^---[ \t\r]*$/); next }
    !on { next }
    /^---[ \t\r]*$/ { for (i = 1; i <= n; i++) print buf[i]; on = 0; next }
    { sub(/\r$/, "") }
    /^[ \t]*-[ \t]+/ { if (key != "") { v = $0; sub(/^[ \t]*-[ \t]+/, "", v); out(key, clean(v)) } next }
    /^[^ \t:#][^:]*:([ \t]|$)/ {
      key = $0; sub(/:.*/, "", key); key = trim(key)
      v = $0; sub(/^[^:]*:/, "", v); v = trim(v)
      if (v ~ /^\[.*\]$/ && v !~ /^\[\[/) {
        v = substr(v, 2, length(v) - 2); c = split(v, part, ",")
        for (i = 1; i <= c; i++) out(key, clean(part[i]))
        if (!c) out(key, "")
      } else out(key, clean(v))
    }' {} + | sort
}

set_props() { # file, then lines of "key: value"
  if [ -n "$(tail -c 1 "$1")" ]; then endnl=0; else endnl=1; fi
  PROPS=$2 ENDNL=$endnl awk '
    BEGIN { c = split(ENVIRON["PROPS"], p, "\n"); for (i = 1; i <= c; i++) { k = p[i]; sub(/:.*/, "", k); name[i] = k } }
    function put(s) { if (NR > 1) printf "\n"; printf "%s", s }
    NR == 1 { cr = ($0 ~ /\r$/) ? "\r" : ""; on = ($0 ~ /^---[ \t\r]*$/); if (!on) bad = 1; put($0); next }
    on && /^---[ \t\r]*$/ { for (i = 1; i <= c; i++) if (!seen[i]) printf "\n%s", p[i] cr; put($0); on = 0; ok = 1; next }
    on { for (i = 1; i <= c; i++) if (!seen[i] && index($0, name[i] ":") == 1) { seen[i] = 1; put(p[i] cr); next } }
    { put($0) }
    END { if (ENVIRON["ENDNL"] == 1) printf "\n"; if (bad || !ok) exit 1 }' "$1" > "$TMP/note" ||
    die "$1 has no complete properties block, so nothing was changed."
  cat "$TMP/note" > "$1"
}

# ---------- commands ----------
cmd_init() {
  need $# 1
  here=$(cd "$(dirname "$0")/.." && pwd) || exit 1
  [ -d "$here/assets/vault" ] || die "Starter files not found in $here/assets/vault"
  mkdir -p "$1" || exit 1
  dest=$(cd "$1" && pwd) || exit 1
  added=0; kept=0
  copy_from() {
    cd "$here/assets/$1" || exit 1
    find . -type f | sort > "$TMP/files"
    while IFS= read -r f; do
      if [ -e "$dest/$f" ]; then kept=$((kept + 1)); continue; fi
      mkdir -p "$dest/$(dirname "$f")" && cp "$f" "$dest/$f" || die "Could not write $dest/$f"
      added=$((added + 1))
    done < "$TMP/files"
  }
  copy_from vault
  [ "$MONEY" = 0 ] || copy_from money
  for d in References Clippings Daily Attachments; do mkdir -p "$dest/$d"; done
  echo "Added $added files, left $kept existing files untouched."
}

FACTS='
BEGIN { FS = "\t"; today = day(ENVIRON["TODAY"]) }
{ v[$1, $2] = $3 }
$2 == "categories" { cat[$1, link($3)] = 1; if (link($3) == "concepts") con[$1] = 1; if (link($3) == "exams") ex[$1] = 1 }
$2 == "course" && link($3) != "" { course[$1] = course[$1] "\t" link($3) }
function exams(   p, d, c, i, part) {
  for (p in ex) {
    d = day(v[p, "start"]); if (d <= today) continue
    c = split(course[p], part, "\t")
    for (i = 2; i <= c; i++) if (!(part[i] in first) || d < first[part[i]]) first[part[i]] = d
  }
}
function exam_for(p,   c, i, part, best) {
  best = 0; c = split(course[p], part, "\t")
  for (i = 2; i <= c; i++) if ((part[i] in first) && (!best || first[part[i]] < best)) best = first[part[i]]
  return best
}'

cmd_due() {
  need $# 1; open_vault "$1"
  scan | awk "$LIB$FACTS"'
    END {
      exams()
      for (p in con) {
        d = day(v[p, "due"]); if (d < 0 || d > today) continue
        e = exam_for(p); r = v[p, "recall"]; if (r == "") r = "new"
        printf "%07d\t%07d\t- %s (due %s, last: %s%s)\n", e ? e : 9999999, d, stem(p), ds(d), r, e ? ", exam " ds(e) : ""
      }
    }' | sort > "$TMP/due"
  total=$(($(wc -l < "$TMP/due")))
  [ "$total" -gt 0 ] || { echo "Nothing is due."; return; }
  echo "$total due. Nearest exam first, then oldest:"
  cut -f 3- "$TMP/due" | head -n "$LIMIT"
  [ "$total" -le "$LIMIT" ] || echo "...and $((total - LIMIT)) more. Spread them over the next days."
}

is_grade() { case $1 in forgot|hard|good|easy) ;; *) die "Grade must be forgot, hard, good or easy. Got: $1" ;; esac; }

cmd_grade() {
  need $# 3; is_grade "$3"; open_vault "$1"
  [ -z "$FROM" ] || whole "$FROM" || die "--from must be a whole number of days."
  notes -print | WANT=$2 awk "$LIB"'
    BEGIN { w = ENVIRON["WANT"]; sub(/\.[mM][dD]$/, "", w) }
    { r = $0; sub(/^\.\//, "", r); sub(/\.md$/, "", r); if (stem($0) == w || r == w) print }' > "$TMP/hit"
  if [ "$(($(wc -l < "$TMP/hit")))" -ne 1 ]; then
    die "Need exactly one note called '$2'. Found: $(tr '\n' ' ' < "$TMP/hit")"
  fi
  file=$(cat "$TMP/hit")
  scan | P=$file G=$3 OLD=$FROM awk "$LIB$FACTS"'
    END {
      p = ENVIRON["P"]; g = ENVIRON["G"]; exams()
      old = ENVIRON["OLD"] == "" ? int(v[p, "interval"] + 0) : ENVIRON["OLD"] + 0
      n = nextiv(old, g); d = today + n; e = exam_for(p); why = ""
      if (e && d >= e) { d = e - 1; if (d < today) d = today; n = d - today; if (n < 1) n = 1; why = " (pulled forward, exam on " ds(e) ")" }
      printf "reviewed: %s\ninterval: %d\ndue: %s\nrecall: %s\n", ds(today), n, ds(d), g
      printf "%s: %s, next on %s%s. To change this grade today, add --from %d\n", stem(p), g, ds(d), why, old
    }' > "$TMP/new"
  set_props "$file" "$(head -n 4 "$TMP/new")"
  tail -n 1 "$TMP/new"
}

cmd_next() {
  need $# 2; whole "$1" || die "The interval must be a whole number of days."; is_grade "$2"
  [ -z "$EXAM" ] || valid_day "$EXAM" || die "--exam must be YYYY-MM-DD."
  I=$1 G=$2 awk "$LIB"'BEGIN {
    t = day(ENVIRON["TODAY"]); n = nextiv(ENVIRON["I"] + 0, ENVIRON["G"]); d = t + n
    if (ENVIRON["EXAM"] != "") { e = day(ENVIRON["EXAM"]); if (e > t && d >= e) { d = e - 1; n = d - t; if (n < 1) n = 1 } }
    printf "interval: %d\ndue: %s\n", n, ds(d) }'
}

cmd_exam() {
  need $# 1; valid_day "$1" || die "The exam date must be YYYY-MM-DD."
  [ -n "$TOPICS" ] || die "Add at least one --topic Name:hours:marks"
  printf '%s' "$TOPICS" | E=$1 awk "$LIB"'
    function fail(s) { print s > "/dev/stderr"; bad = 1; exit 1 }
    function add(d, s) { plan[d] = plan[d] (plan[d] == "" ? "" : "; ") s }
    BEGIN {
      per = ENVIRON["HOURS"]; if (per !~ /^[0-9]*\.?[0-9]+$/ || per + 0 <= 0) fail("--hours must be a number above 0.")
      per += 0
    }
    {
      c = split($0, x, ":")
      if (c < 3 || x[c] !~ /^[0-9]*\.?[0-9]+$/ || x[c - 1] !~ /^[0-9]*\.?[0-9]+$/ || x[c - 1] + 0 <= 0)
        fail("Write topics as Name:hours:marks, with hours above 0. Got: " $0)
      n++; hrs[n] = x[c - 1] + 0; mk[n] = x[c] + 0
      name[n] = substr($0, 1, length($0) - length(x[c]) - length(x[c - 1]) - 2); need += hrs[n]
    }
    END {
      if (bad) exit 1
      ex = day(ENVIRON["E"]); first = day(ENVIRON["TODAY"]); last = ex - 1
      if (ENVIRON["DAYS"] + 0 > 0 && ex - ENVIRON["DAYS"] > first) first = ex - ENVIRON["DAYS"]
      total = last - first + 1
      if (total < 1) { print "There is no full study day left before this exam. Use today for recall and past questions on the highest-mark topics."; exit 1 }
      for (d = first; d <= last; d++) room[d] = per
      if (total >= 3) {
        b = per / 2 < 1.5 ? per / 2 : 1.5
        add(first, "Past papers: question types and marks (" num(b) " h)"); room[first] -= b
        add(last, "Mock under time, weak spots, summary sheet (all day)"); room[last] = 0
      } else if (total == 2) { add(last, "Past questions and weak spots (" num(per / 2) " h)"); room[last] -= per / 2 }
      for (d = first; d <= last; d++) cap += room[d]
      for (i = 1; i <= n; i++) ord[i] = i
      for (i = 2; i <= n; i++) {            # most marks per hour first
        k = ord[i]
        for (j = i - 1; j >= 1 && mk[ord[j]] / hrs[ord[j]] < mk[k] / hrs[k]; j--) ord[j + 1] = ord[j]
        ord[j + 1] = k
      }
      for (i = 1; i <= n; i++) {
        k = ord[i]; r = hrs[k]
        for (d = first; d <= last && r > 1e-9; d++) {
          u = r < room[d] ? r : room[d]
          if (u > 1e-9) { add(d, name[k] " (" num(u) " h)"); room[d] -= u; r -= u }
        }
        if (r > 1e-9) over = over "- " name[k] ": " num(r) " h (" num(mk[k]) " marks)\n"
      }
      printf "Exam %s. Study days: %d, %s h a day. Topics need %s h; room for %s h.\n\n", ds(ex), total, num(per), num(need), num(cap)
      print "| Day | Work |\n|---|---|"
      for (d = first; d <= last; d++) printf "| %s %s | %s |\n", ds(d), wd(d), (plan[d] == "" ? "Spare: catch up or rest" : plan[d])
      print "\nStart each day with 10 minutes of recall on earlier topics."
      if (over != "") printf "\nDoes not fit:\n%sChoose: more hours, a lighter first pass, or leave these out. Don\047t take it from sleep.\n", over
    }'
}

cmd_check() {
  need $# 1; open_vault "$1"
  count=$(($(notes -print | wc -l)))
  scan | COUNT=$count awk "$LIB$FACTS"'
    function bad(p, s) { sub(/^\.\//, "", p); msg[++m] = "- " p ": " s }
    { path[$1] = 1; if ($2 ~ /^(created|start|end|due|reviewed|review|published)$/ && $3 != "" && day($3) < 0 && $1 != "./Autopilot/Profile.md") dates[$1 ": " $2] = $3 }
    END {
      pf = "./Autopilot/Profile.md"; top = 5
      if (pf in path) {
        if (v[pf, "rating_max"] ~ /^[0-9]+$/) top = v[pf, "rating_max"] + 0
        else if (v[pf, "rating_max"] != "") bad(pf, "rating_max is not a whole number")
        k = split("timezone sleep_hours wake vault tasks_home calendar", want, " ")
        for (i = 1; i <= k; i++) if (v[pf, want[i]] == "") bad(pf, want[i] " is empty")
      } else bad(pf, "missing, so run the day 1 interview")
      for (p in path) {
        r = v[p, "rating"]
        if (r != "" && (r !~ /^[0-9]+$/ || r < 1 || r + 0 > top)) bad(p, "rating " r " is not a whole number from 1 to " top)
        if (((p, "projects") in cat) && v[p, "status"] == "active" && v[p, "next"] == "") bad(p, "active project without a next action")
      }
      for (d in dates) bad(d, "not a real YYYY-MM-DD date (" dates[d] ")")
      printf "Checked %d notes. %d to look at.\n", ENVIRON["COUNT"], m
      for (i = 1; i <= m; i++) print msg[i] | "sort"
    }'
}

cmd_rescale() {
  need $# 1
  whole "$FROM" && whole "$TO" && [ "$FROM" -ge 2 ] && [ "$TO" -ge 2 ] || die "Give --from and --to as whole numbers of 2 or more."
  open_vault "$1"
  scan | awk 'BEGIN { FS = "\t"; a = ENVIRON["FROM"]; b = ENVIRON["TO"] }
    $2 == "rating" && $3 ~ /^[0-9]+(\.[0-9]+)?$/ && $3 >= 1 && $3 + 0 <= a + 0 {
      printf "%s\t%s\t%d\n", $1, $3, int(1 + ($3 - 1) * (b - 1) / (a - 1) + 0.5) }' > "$TMP/rate"
  tab=$(printf '\t')
  while IFS=$tab read -r f old new; do
    echo "- $(basename "$f" .md): $old -> $new"
    [ "$APPLY" = 0 ] || set_props "$f" "rating: $new"
  done < "$TMP/rate"
  n=$(($(wc -l < "$TMP/rate")))
  if [ "$APPLY" = 1 ]; then echo "$n ratings converted."; else echo "$n ratings would change. Add --apply to write."; fi
}

# ---------- timetable: rows "| 2026-12-28 | 09:00 | 10:30 | What | kind | status |" ----------
ROWS='
function rows(line,   n) {
  n = cells(line, c); if (n < 4 || c[1] !~ /^[0-9][0-9][0-9][0-9]-/) return 0
  D = day(c[1]); S = mins(c[2]); F = mins(c[3]); W = c[4]
  K = n >= 5 ? tolower(c[5]) : ""; if (K == "") K = "light"
  T = n >= 6 ? tolower(c[6]) : ""
  return 1
}'

table_input() {
  if [ "$1" = - ]; then cat > "$TMP/table"; else [ -f "$1" ] || die "File not found: $1"; cat "$1" > "$TMP/table"; fi
}

cmd_week() {
  need $# 1; table_input "$1"
  awk "$LIB$ROWS"'
    function hit(a, b, x, y) { return a < y && x < b }
    BEGIN {
      wake = mins(ENVIRON["WAKE"]); bed = mins(ENVIRON["SLEEP"])
      if ((ENVIRON["WAKE"] != "" && wake < 0) || (ENVIRON["SLEEP"] != "" && bed < 0)) { print "--wake and --sleep must be HH:MM."; stop = 1; exit 1 }
      known = wake >= 0 && bed >= 0
      if (known) awake = (bed - wake + 1440) % 1440
    }
    rows($0) {
      if (D < 0 || S < 0 || F < 0) { print "Can\047t read: " $0; probs++; next }
      if (F <= S) { print "Ends before it starts (split blocks that cross midnight): " $0; probs++; next }
      if (T == "dropped" || T == "moved" || T == "missed") next
      n++; dd[n] = D; ss[n] = S; ff[n] = F; ww[n] = W; from[n] = c[2]; to[n] = c[3]
      days[D] = 1; if (lo == "" || D < lo) lo = D; if (D > hi) hi = D
      if (K == "fixed") fixed[D] += F - S
      else if (K == "rest") rest[D] += F - S
      else if (K != "sleep") work[D] += F - S
      if (known && K != "sleep") {
        asleep = bed > wake ? (hit(S, F, bed, 1440) || hit(S, F, 0, wake)) : hit(S, F, bed, wake)
        if (asleep) { printf "In sleep time: %s %s-%s %s\n", ds(D), c[2], c[3], W; probs++ }
      }
    }
    END {
      if (stop) exit 1
      if (!n) { print "No timetable rows found."; exit 1 }
      for (i = 1; i <= n; i++) for (j = i + 1; j <= n; j++)
        if (dd[i] == dd[j] && hit(ss[i], ff[i], ss[j], ff[j])) {
          printf "Clash: %s %s-%s %s / %s-%s %s\n", ds(dd[i]), from[i], to[i], ww[i], from[j], to[j], ww[j]; probs++
        }
      print "| Day | Fixed | Planned work | Load |\n|---|---|---|---|"
      for (d = lo; d <= hi; d++) if (d in days) {
        l = "-"
        if (known) {
          free = awake - fixed[d]
          if (free > 0) { pct = rnd(100 * work[d] / free); l = pct "% of free time"; if (pct > ENVIRON["LOAD"] + 0) { l = l ", too full"; probs++ } }
          else l = "no free time"
        }
        printf "| %s %s | %s h | %s h | %s |\n", ds(d), wd(d), num(fixed[d] / 60), num(work[d] / 60), l
      }
      print probs ? probs " to fix." : "No problems found."
    }' "$TMP/table"
}

cmd_ics() {
  need $# 1; table_input "$1"
  STAMP=$(date -u +%Y%m%dT%H%M%SZ) awk "$LIB$ROWS"'
    function esc(s) {
      while (match(s, /\[\[[^]]*\]\]/)) {
        x = substr(s, RSTART + 2, RLENGTH - 4); sub(/^.*\|/, "", x)
        s = substr(s, 1, RSTART - 1) x substr(s, RSTART + RLENGTH)
      }
      gsub(/\\/, "\\\\", s); gsub(/;/, "\\;", s); gsub(/,/, "\\,", s); return s
    }
    function put(s,   k, ch) {               # lines may hold 75 bytes; never cut inside a character
      while (length(s) > 73) {
        k = 73; ch = substr(s, k + 1, 1)
        while (k > 1 && ch >= "\200" && ch < "\300") { k--; ch = substr(s, k + 1, 1) }
        printf "%s\r\n", substr(s, 1, k); s = " " substr(s, k + 1)
      }
      printf "%s\r\n", s
    }
    function at(d, m,   x) { x = ds(d + int(m / 1440)); m %= 1440; gsub(/-/, "", x); return sprintf("%sT%02d%02d00", x, int(m / 60), m % 60) }
    BEGIN { put("BEGIN:VCALENDAR"); put("VERSION:2.0"); put("PRODID:-//autopilot//timetable//EN") }
    rows($0) && D >= 0 && S >= 0 && F > S && T != "dropped" && T != "moved" && T != "missed" && T != "done" && K != "sleep" {
      if (ENVIRON["ALL"] != 1 && (K == "fixed" || K == "rest")) next
      put("BEGIN:VEVENT"); put("UID:" at(D, S) "-" (++u) "@autopilot"); put("DTSTAMP:" ENVIRON["STAMP"])
      put("DTSTART:" at(D, S)); put("DTEND:" at(D, F)); put("SUMMARY:" esc(W)); put("DESCRIPTION:autopilot " K); put("END:VEVENT")
    }
    END { put("END:VCALENDAR"); if (!u) { print "No blocks to export." > "/dev/stderr"; exit 1 } }' "$TMP/table"
}

# ---------- money ----------
cmd_spend() {
  need $# 3; vault=$1; amount=$(printf '%s' "$2" | tr -d ', '); cat_=$3; shift 3
  A=$amount awk 'BEGIN { a = ENVIRON["A"]; exit !(a ~ /^[0-9]*\.?[0-9]+$/ && a + 0 > 0) }' || die "The amount must be a number above 0, without a currency sign."
  open_vault "$vault"
  mon=$(printf '%s' "$TODAY" | cut -c 1-7); file="Money/$mon Money.md"
  mkdir -p Money
  [ -f "$file" ] || printf -- '---\ncategories:\n  - "[[Money]]"\nstart: %s-01\n---\n\n| Date | In or out | Amount | Category | Note |\n|---|---|---|---|---|\n' "$mon" > "$file"
  A=$amount C=$cat_ N=$* awk "$LIB"'
    function safe(s) { gsub(/[\r\n\t]+/, " ", s); gsub(/\|/, "/", s); return trim(s) }
    { line[NR] = $0; if ($0 ~ /^\| *([0-9][0-9][0-9][0-9]-|Date|---)|^\|---/) last = NR }
    END {
      row = "| " ENVIRON["TODAY"] " | " ENVIRON["KIND"] " | " num(ENVIRON["A"] + 0) " | " tolower(safe(ENVIRON["C"])) " | " safe(ENVIRON["N"]) " |"
      if (!last) last = NR
      for (i = 1; i <= NR; i++) { print line[i]; if (i == last) print row }
    }' "$file" > "$TMP/money" && cat "$TMP/money" > "$file" || die "Could not write $file"
  if [ "$KIND" = in ]; then echo "Logged income: $amount, $cat_"; else echo "Logged: $amount, $cat_"; fi
  MONTH=$mon; export MONTH
  [ "$KIND" = in ] || budget_table | C=$cat_ awk "$LIB"'
    cells($0, c) >= 5 && c[1] == tolower(trim(ENVIRON["C"])) && c[3] != "-" { printf "%s this month: %s of %s, %s\n", c[1], c[2], c[3], c[5] }'
}

budget_table() {
  : > "$TMP/none"
  plan=Money/Budget.md; [ -f "$plan" ] || plan=$TMP/none
  log="Money/$MONTH Money.md"; [ -f "$log" ] || log=$TMP/none
  # shellcheck disable=SC2094
  { printf 'PLAN\n'; cat "$plan"; printf '\nLOG\n'; cat "$log"; } | awk "$LIB"'
    function amt(s) { gsub(/[, ]/, "", s); return s ~ /^[0-9]*\.?[0-9]+$/ ? s + 0 : -1 }
    BEGIN {
      m = ENVIRON["MONTH"]; first = day(m "-01"); x = first + 31; nxt = day(substr(ds(x), 1, 7) "-01"); len = nxt - first
      t = day(ENVIRON["TODAY"]); gone = t - first + 1; if (gone > len) gone = len; if (gone < 0) gone = 0
    }
    { sub(/\r$/, "") }
    $0 == "PLAN" { part = "plan"; next }
    $0 == "LOG" { part = "log"; next }
    part == "plan" && /^currency:/ { cur = $0; sub(/^currency:/, "", cur); cur = clean(cur); next }
    part == "plan" && /^## / { sect = tolower($0); next }
    part == "plan" && sect ~ /limit/ && cells($0, c) >= 2 && amt(c[2]) >= 0 { k = tolower(c[1]); if (!(k in lim)) ord[++n] = k; lim[k] = amt(c[2]) }
    part == "plan" && sect ~ /regular/ && cells($0, c) >= 3 && amt(c[2]) >= 0 { r++; rn[r] = c[1]; ra[r] = amt(c[2]); rd[r] = c[3] }
    part == "log" && cells($0, c) >= 4 && day(c[1]) >= 0 {
      a = amt(c[3]); if (a < 0) { print "Can\047t read: " $0; next }
      if (tolower(c[2]) == "in") { inc += a; next }
      k = tolower(c[4]); if (!(k in lim) && !(k in sp)) ord[++n] = k
      sp[k] += a; out += a; seen = seen "\n" tolower(c[5])
    }
    END {
      printf "%s%s, day %d of %d. Out %s, in %s.\n\n", m, (cur == "" ? "" : " (" cur ")"), gone, len, num(out), num(inc)
      print "| Category | Spent | Limit | Left | Status |\n|---|---|---|---|---|"
      for (i = 1; i <= n; i++) {
        k = ord[i]; s = sp[k] + 0
        if (!(k in lim)) { printf "| %s | %s | - | - | no limit set |\n", k, num(s); continue }
        l = lim[k]
        st = s > l ? "over" : s == l && l > 0 ? "used up" : l > 0 && s >= 0.8 * l ? "near the limit" : l > 0 && s / l > gone / len + 0.2 ? "going fast" : "ok"
        printf "| %s | %s | %s | %s | %s |\n", k, num(s), num(l), num(l - s), st
      }
      for (i = 1; i <= r; i++) if (!index(seen, tolower(rn[i]))) wait = wait "- " rn[i] ": " num(ra[i]) ", day " rd[i] "\n"
      if (wait != "") printf "\nRegular payments not logged yet:\n%s", wait
    }'
}

cmd_budget() {
  need $# 1; open_vault "$1"
  [ -n "$MONTH" ] || MONTH=$(printf '%s' "$TODAY" | cut -c 1-7)
  valid_day "$MONTH-01" || die "--month must be YYYY-MM."
  export MONTH; budget_table
}

case $CMD in
  init|due|grade|next|exam|check|rescale|week|ics|spend|budget) "cmd_$CMD" "$@" ;;
  help|-h|--help) usage ;;
  *) usage >&2; exit 1 ;;
esac
