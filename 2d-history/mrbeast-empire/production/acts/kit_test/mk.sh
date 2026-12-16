#!/bin/bash
# builds kit_test/act.html from head.tmpl + body.js + foot.tmpl
cd "$(dirname "$0")"; sed "s/BE act N/BE kit test/" ../head.tmpl > act.html; cat body.js >> act.html; cat ../foot.tmpl >> act.html
