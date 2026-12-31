goog.provide('cljs.repl');
cljs.repl.print_doc = (function cljs$repl$print_doc(p__21072){
var map__21075 = p__21072;
var map__21075__$1 = cljs.core.__destructure_map(map__21075);
var m = map__21075__$1;
var n = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21075__$1,new cljs.core.Keyword(null,"ns","ns",441598760));
var nm = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21075__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["-------------------------"], 0));

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(function (){var or__5002__auto__ = new cljs.core.Keyword(null,"spec","spec",347520401).cljs$core$IFn$_invoke$arity$1(m);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return [(function (){var temp__5804__auto__ = new cljs.core.Keyword(null,"ns","ns",441598760).cljs$core$IFn$_invoke$arity$1(m);
if(cljs.core.truth_(temp__5804__auto__)){
var ns = temp__5804__auto__;
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(ns),"/"].join('');
} else {
return null;
}
})(),cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(m))].join('');
}
})()], 0));

if(cljs.core.truth_(new cljs.core.Keyword(null,"protocol","protocol",652470118).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Protocol"], 0));
} else {
}

if(cljs.core.truth_(new cljs.core.Keyword(null,"forms","forms",2045992350).cljs$core$IFn$_invoke$arity$1(m))){
var seq__21114_21539 = cljs.core.seq(new cljs.core.Keyword(null,"forms","forms",2045992350).cljs$core$IFn$_invoke$arity$1(m));
var chunk__21116_21540 = null;
var count__21118_21541 = (0);
var i__21119_21542 = (0);
while(true){
if((i__21119_21542 < count__21118_21541)){
var f_21544 = chunk__21116_21540.cljs$core$IIndexed$_nth$arity$2(null, i__21119_21542);
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["  ",f_21544], 0));


var G__21545 = seq__21114_21539;
var G__21546 = chunk__21116_21540;
var G__21547 = count__21118_21541;
var G__21548 = (i__21119_21542 + (1));
seq__21114_21539 = G__21545;
chunk__21116_21540 = G__21546;
count__21118_21541 = G__21547;
i__21119_21542 = G__21548;
continue;
} else {
var temp__5804__auto___21549 = cljs.core.seq(seq__21114_21539);
if(temp__5804__auto___21549){
var seq__21114_21550__$1 = temp__5804__auto___21549;
if(cljs.core.chunked_seq_QMARK_(seq__21114_21550__$1)){
var c__5525__auto___21551 = cljs.core.chunk_first(seq__21114_21550__$1);
var G__21557 = cljs.core.chunk_rest(seq__21114_21550__$1);
var G__21558 = c__5525__auto___21551;
var G__21559 = cljs.core.count(c__5525__auto___21551);
var G__21560 = (0);
seq__21114_21539 = G__21557;
chunk__21116_21540 = G__21558;
count__21118_21541 = G__21559;
i__21119_21542 = G__21560;
continue;
} else {
var f_21561 = cljs.core.first(seq__21114_21550__$1);
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["  ",f_21561], 0));


var G__21562 = cljs.core.next(seq__21114_21550__$1);
var G__21563 = null;
var G__21564 = (0);
var G__21565 = (0);
seq__21114_21539 = G__21562;
chunk__21116_21540 = G__21563;
count__21118_21541 = G__21564;
i__21119_21542 = G__21565;
continue;
}
} else {
}
}
break;
}
} else {
if(cljs.core.truth_(new cljs.core.Keyword(null,"arglists","arglists",1661989754).cljs$core$IFn$_invoke$arity$1(m))){
var arglists_21567 = new cljs.core.Keyword(null,"arglists","arglists",1661989754).cljs$core$IFn$_invoke$arity$1(m);
if(cljs.core.truth_((function (){var or__5002__auto__ = new cljs.core.Keyword(null,"macro","macro",-867863404).cljs$core$IFn$_invoke$arity$1(m);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return new cljs.core.Keyword(null,"repl-special-function","repl-special-function",1262603725).cljs$core$IFn$_invoke$arity$1(m);
}
})())){
cljs.core.prn.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([arglists_21567], 0));
} else {
cljs.core.prn.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"quote","quote",1377916282,null),cljs.core.first(arglists_21567)))?cljs.core.second(arglists_21567):arglists_21567)], 0));
}
} else {
}
}

if(cljs.core.truth_(new cljs.core.Keyword(null,"special-form","special-form",-1326536374).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Special Form"], 0));

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",new cljs.core.Keyword(null,"doc","doc",1913296891).cljs$core$IFn$_invoke$arity$1(m)], 0));

if(cljs.core.contains_QMARK_(m,new cljs.core.Keyword(null,"url","url",276297046))){
if(cljs.core.truth_(new cljs.core.Keyword(null,"url","url",276297046).cljs$core$IFn$_invoke$arity$1(m))){
return cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([["\n  Please see http://clojure.org/",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"url","url",276297046).cljs$core$IFn$_invoke$arity$1(m))].join('')], 0));
} else {
return null;
}
} else {
return cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([["\n  Please see http://clojure.org/special_forms#",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(m))].join('')], 0));
}
} else {
if(cljs.core.truth_(new cljs.core.Keyword(null,"macro","macro",-867863404).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Macro"], 0));
} else {
}

if(cljs.core.truth_(new cljs.core.Keyword(null,"spec","spec",347520401).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Spec"], 0));
} else {
}

if(cljs.core.truth_(new cljs.core.Keyword(null,"repl-special-function","repl-special-function",1262603725).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["REPL Special Function"], 0));
} else {
}

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",new cljs.core.Keyword(null,"doc","doc",1913296891).cljs$core$IFn$_invoke$arity$1(m)], 0));

if(cljs.core.truth_(new cljs.core.Keyword(null,"protocol","protocol",652470118).cljs$core$IFn$_invoke$arity$1(m))){
var seq__21152_21582 = cljs.core.seq(new cljs.core.Keyword(null,"methods","methods",453930866).cljs$core$IFn$_invoke$arity$1(m));
var chunk__21153_21583 = null;
var count__21154_21584 = (0);
var i__21155_21585 = (0);
while(true){
if((i__21155_21585 < count__21154_21584)){
var vec__21175_21587 = chunk__21153_21583.cljs$core$IIndexed$_nth$arity$2(null, i__21155_21585);
var name_21588 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21175_21587,(0),null);
var map__21178_21589 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21175_21587,(1),null);
var map__21178_21590__$1 = cljs.core.__destructure_map(map__21178_21589);
var doc_21591 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21178_21590__$1,new cljs.core.Keyword(null,"doc","doc",1913296891));
var arglists_21592 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21178_21590__$1,new cljs.core.Keyword(null,"arglists","arglists",1661989754));
cljs.core.println();

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",name_21588], 0));

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",arglists_21592], 0));

if(cljs.core.truth_(doc_21591)){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",doc_21591], 0));
} else {
}


var G__21594 = seq__21152_21582;
var G__21595 = chunk__21153_21583;
var G__21596 = count__21154_21584;
var G__21597 = (i__21155_21585 + (1));
seq__21152_21582 = G__21594;
chunk__21153_21583 = G__21595;
count__21154_21584 = G__21596;
i__21155_21585 = G__21597;
continue;
} else {
var temp__5804__auto___21603 = cljs.core.seq(seq__21152_21582);
if(temp__5804__auto___21603){
var seq__21152_21604__$1 = temp__5804__auto___21603;
if(cljs.core.chunked_seq_QMARK_(seq__21152_21604__$1)){
var c__5525__auto___21605 = cljs.core.chunk_first(seq__21152_21604__$1);
var G__21606 = cljs.core.chunk_rest(seq__21152_21604__$1);
var G__21607 = c__5525__auto___21605;
var G__21608 = cljs.core.count(c__5525__auto___21605);
var G__21609 = (0);
seq__21152_21582 = G__21606;
chunk__21153_21583 = G__21607;
count__21154_21584 = G__21608;
i__21155_21585 = G__21609;
continue;
} else {
var vec__21179_21610 = cljs.core.first(seq__21152_21604__$1);
var name_21611 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21179_21610,(0),null);
var map__21182_21612 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21179_21610,(1),null);
var map__21182_21613__$1 = cljs.core.__destructure_map(map__21182_21612);
var doc_21614 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21182_21613__$1,new cljs.core.Keyword(null,"doc","doc",1913296891));
var arglists_21615 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21182_21613__$1,new cljs.core.Keyword(null,"arglists","arglists",1661989754));
cljs.core.println();

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",name_21611], 0));

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",arglists_21615], 0));

if(cljs.core.truth_(doc_21614)){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",doc_21614], 0));
} else {
}


var G__21616 = cljs.core.next(seq__21152_21604__$1);
var G__21617 = null;
var G__21618 = (0);
var G__21619 = (0);
seq__21152_21582 = G__21616;
chunk__21153_21583 = G__21617;
count__21154_21584 = G__21618;
i__21155_21585 = G__21619;
continue;
}
} else {
}
}
break;
}
} else {
}

if(cljs.core.truth_(n)){
var temp__5804__auto__ = cljs.spec.alpha.get_spec(cljs.core.symbol.cljs$core$IFn$_invoke$arity$2(cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.ns_name(n)),cljs.core.name(nm)));
if(cljs.core.truth_(temp__5804__auto__)){
var fnspec = temp__5804__auto__;
cljs.core.print.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Spec"], 0));

var seq__21194 = cljs.core.seq(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"args","args",1315556576),new cljs.core.Keyword(null,"ret","ret",-468222814),new cljs.core.Keyword(null,"fn","fn",-1175266204)], null));
var chunk__21195 = null;
var count__21196 = (0);
var i__21197 = (0);
while(true){
if((i__21197 < count__21196)){
var role = chunk__21195.cljs$core$IIndexed$_nth$arity$2(null, i__21197);
var temp__5804__auto___21620__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(fnspec,role);
if(cljs.core.truth_(temp__5804__auto___21620__$1)){
var spec_21621 = temp__5804__auto___21620__$1;
cljs.core.print.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([["\n ",cljs.core.name(role),":"].join(''),cljs.spec.alpha.describe(spec_21621)], 0));
} else {
}


var G__21630 = seq__21194;
var G__21631 = chunk__21195;
var G__21632 = count__21196;
var G__21633 = (i__21197 + (1));
seq__21194 = G__21630;
chunk__21195 = G__21631;
count__21196 = G__21632;
i__21197 = G__21633;
continue;
} else {
var temp__5804__auto____$1 = cljs.core.seq(seq__21194);
if(temp__5804__auto____$1){
var seq__21194__$1 = temp__5804__auto____$1;
if(cljs.core.chunked_seq_QMARK_(seq__21194__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__21194__$1);
var G__21634 = cljs.core.chunk_rest(seq__21194__$1);
var G__21635 = c__5525__auto__;
var G__21636 = cljs.core.count(c__5525__auto__);
var G__21637 = (0);
seq__21194 = G__21634;
chunk__21195 = G__21635;
count__21196 = G__21636;
i__21197 = G__21637;
continue;
} else {
var role = cljs.core.first(seq__21194__$1);
var temp__5804__auto___21638__$2 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(fnspec,role);
if(cljs.core.truth_(temp__5804__auto___21638__$2)){
var spec_21639 = temp__5804__auto___21638__$2;
cljs.core.print.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([["\n ",cljs.core.name(role),":"].join(''),cljs.spec.alpha.describe(spec_21639)], 0));
} else {
}


var G__21640 = cljs.core.next(seq__21194__$1);
var G__21641 = null;
var G__21642 = (0);
var G__21643 = (0);
seq__21194 = G__21640;
chunk__21195 = G__21641;
count__21196 = G__21642;
i__21197 = G__21643;
continue;
}
} else {
return null;
}
}
break;
}
} else {
return null;
}
} else {
return null;
}
}
});
/**
 * Constructs a data representation for a Error with keys:
 *  :cause - root cause message
 *  :phase - error phase
 *  :via - cause chain, with cause keys:
 *           :type - exception class symbol
 *           :message - exception message
 *           :data - ex-data
 *           :at - top stack element
 *  :trace - root cause stack elements
 */
cljs.repl.Error__GT_map = (function cljs$repl$Error__GT_map(o){
return cljs.core.Throwable__GT_map(o);
});
/**
 * Returns an analysis of the phase, error, cause, and location of an error that occurred
 *   based on Throwable data, as returned by Throwable->map. All attributes other than phase
 *   are optional:
 *  :clojure.error/phase - keyword phase indicator, one of:
 *    :read-source :compile-syntax-check :compilation :macro-syntax-check :macroexpansion
 *    :execution :read-eval-result :print-eval-result
 *  :clojure.error/source - file name (no path)
 *  :clojure.error/line - integer line number
 *  :clojure.error/column - integer column number
 *  :clojure.error/symbol - symbol being expanded/compiled/invoked
 *  :clojure.error/class - cause exception class symbol
 *  :clojure.error/cause - cause exception message
 *  :clojure.error/spec - explain-data for spec error
 */
cljs.repl.ex_triage = (function cljs$repl$ex_triage(datafied_throwable){
var map__21327 = datafied_throwable;
var map__21327__$1 = cljs.core.__destructure_map(map__21327);
var via = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21327__$1,new cljs.core.Keyword(null,"via","via",-1904457336));
var trace = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21327__$1,new cljs.core.Keyword(null,"trace","trace",-1082747415));
var phase = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__21327__$1,new cljs.core.Keyword(null,"phase","phase",575722892),new cljs.core.Keyword(null,"execution","execution",253283524));
var map__21328 = cljs.core.last(via);
var map__21328__$1 = cljs.core.__destructure_map(map__21328);
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21328__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var message = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21328__$1,new cljs.core.Keyword(null,"message","message",-406056002));
var data = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21328__$1,new cljs.core.Keyword(null,"data","data",-232669377));
var map__21329 = data;
var map__21329__$1 = cljs.core.__destructure_map(map__21329);
var problems = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21329__$1,new cljs.core.Keyword("cljs.spec.alpha","problems","cljs.spec.alpha/problems",447400814));
var fn = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21329__$1,new cljs.core.Keyword("cljs.spec.alpha","fn","cljs.spec.alpha/fn",408600443));
var caller = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21329__$1,new cljs.core.Keyword("cljs.spec.test.alpha","caller","cljs.spec.test.alpha/caller",-398302390));
var map__21330 = new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(cljs.core.first(via));
var map__21330__$1 = cljs.core.__destructure_map(map__21330);
var top_data = map__21330__$1;
var source = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21330__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397));
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3((function (){var G__21340 = phase;
var G__21340__$1 = (((G__21340 instanceof cljs.core.Keyword))?G__21340.fqn:null);
switch (G__21340__$1) {
case "read-source":
var map__21345 = data;
var map__21345__$1 = cljs.core.__destructure_map(map__21345);
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21345__$1,new cljs.core.Keyword("clojure.error","line","clojure.error/line",-1816287471));
var column = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21345__$1,new cljs.core.Keyword("clojure.error","column","clojure.error/column",304721553));
var G__21348 = cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(cljs.core.second(via)),top_data], 0));
var G__21348__$1 = (cljs.core.truth_(source)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__21348,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397),source):G__21348);
var G__21348__$2 = (cljs.core.truth_((function (){var fexpr__21352 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["NO_SOURCE_PATH",null,"NO_SOURCE_FILE",null], null), null);
return (fexpr__21352.cljs$core$IFn$_invoke$arity$1 ? fexpr__21352.cljs$core$IFn$_invoke$arity$1(source) : fexpr__21352.call(null, source));
})())?cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(G__21348__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397)):G__21348__$1);
if(cljs.core.truth_(message)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__21348__$2,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742),message);
} else {
return G__21348__$2;
}

break;
case "compile-syntax-check":
case "compilation":
case "macro-syntax-check":
case "macroexpansion":
var G__21355 = top_data;
var G__21355__$1 = (cljs.core.truth_(source)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__21355,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397),source):G__21355);
var G__21355__$2 = (cljs.core.truth_((function (){var fexpr__21356 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["NO_SOURCE_PATH",null,"NO_SOURCE_FILE",null], null), null);
return (fexpr__21356.cljs$core$IFn$_invoke$arity$1 ? fexpr__21356.cljs$core$IFn$_invoke$arity$1(source) : fexpr__21356.call(null, source));
})())?cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(G__21355__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397)):G__21355__$1);
var G__21355__$3 = (cljs.core.truth_(type)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__21355__$2,new cljs.core.Keyword("clojure.error","class","clojure.error/class",278435890),type):G__21355__$2);
var G__21355__$4 = (cljs.core.truth_(message)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__21355__$3,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742),message):G__21355__$3);
if(cljs.core.truth_(problems)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__21355__$4,new cljs.core.Keyword("clojure.error","spec","clojure.error/spec",2055032595),data);
} else {
return G__21355__$4;
}

break;
case "read-eval-result":
case "print-eval-result":
var vec__21359 = cljs.core.first(trace);
var source__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21359,(0),null);
var method = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21359,(1),null);
var file = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21359,(2),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21359,(3),null);
var G__21362 = top_data;
var G__21362__$1 = (cljs.core.truth_(line)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__21362,new cljs.core.Keyword("clojure.error","line","clojure.error/line",-1816287471),line):G__21362);
var G__21362__$2 = (cljs.core.truth_(file)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__21362__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397),file):G__21362__$1);
var G__21362__$3 = (cljs.core.truth_((function (){var and__5000__auto__ = source__$1;
if(cljs.core.truth_(and__5000__auto__)){
return method;
} else {
return and__5000__auto__;
}
})())?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__21362__$2,new cljs.core.Keyword("clojure.error","symbol","clojure.error/symbol",1544821994),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[source__$1,method],null))):G__21362__$2);
var G__21362__$4 = (cljs.core.truth_(type)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__21362__$3,new cljs.core.Keyword("clojure.error","class","clojure.error/class",278435890),type):G__21362__$3);
if(cljs.core.truth_(message)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__21362__$4,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742),message);
} else {
return G__21362__$4;
}

break;
case "execution":
var vec__21364 = cljs.core.first(trace);
var source__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21364,(0),null);
var method = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21364,(1),null);
var file = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21364,(2),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21364,(3),null);
var file__$1 = cljs.core.first(cljs.core.remove.cljs$core$IFn$_invoke$arity$2((function (p1__21312_SHARP_){
var or__5002__auto__ = (p1__21312_SHARP_ == null);
if(or__5002__auto__){
return or__5002__auto__;
} else {
var fexpr__21367 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["NO_SOURCE_PATH",null,"NO_SOURCE_FILE",null], null), null);
return (fexpr__21367.cljs$core$IFn$_invoke$arity$1 ? fexpr__21367.cljs$core$IFn$_invoke$arity$1(p1__21312_SHARP_) : fexpr__21367.call(null, p1__21312_SHARP_));
}
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"file","file",-1269645878).cljs$core$IFn$_invoke$arity$1(caller),file], null)));
var err_line = (function (){var or__5002__auto__ = new cljs.core.Keyword(null,"line","line",212345235).cljs$core$IFn$_invoke$arity$1(caller);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return line;
}
})();
var G__21370 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword("clojure.error","class","clojure.error/class",278435890),type], null);
var G__21370__$1 = (cljs.core.truth_(err_line)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__21370,new cljs.core.Keyword("clojure.error","line","clojure.error/line",-1816287471),err_line):G__21370);
var G__21370__$2 = (cljs.core.truth_(message)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__21370__$1,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742),message):G__21370__$1);
var G__21370__$3 = (cljs.core.truth_((function (){var or__5002__auto__ = fn;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
var and__5000__auto__ = source__$1;
if(cljs.core.truth_(and__5000__auto__)){
return method;
} else {
return and__5000__auto__;
}
}
})())?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__21370__$2,new cljs.core.Keyword("clojure.error","symbol","clojure.error/symbol",1544821994),(function (){var or__5002__auto__ = fn;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[source__$1,method],null));
}
})()):G__21370__$2);
var G__21370__$4 = (cljs.core.truth_(file__$1)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__21370__$3,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397),file__$1):G__21370__$3);
if(cljs.core.truth_(problems)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__21370__$4,new cljs.core.Keyword("clojure.error","spec","clojure.error/spec",2055032595),data);
} else {
return G__21370__$4;
}

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__21340__$1)].join('')));

}
})(),new cljs.core.Keyword("clojure.error","phase","clojure.error/phase",275140358),phase);
});
/**
 * Returns a string from exception data, as produced by ex-triage.
 *   The first line summarizes the exception phase and location.
 *   The subsequent lines describe the cause.
 */
cljs.repl.ex_str = (function cljs$repl$ex_str(p__21414){
var map__21416 = p__21414;
var map__21416__$1 = cljs.core.__destructure_map(map__21416);
var triage_data = map__21416__$1;
var phase = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21416__$1,new cljs.core.Keyword("clojure.error","phase","clojure.error/phase",275140358));
var source = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21416__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397));
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21416__$1,new cljs.core.Keyword("clojure.error","line","clojure.error/line",-1816287471));
var column = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21416__$1,new cljs.core.Keyword("clojure.error","column","clojure.error/column",304721553));
var symbol = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21416__$1,new cljs.core.Keyword("clojure.error","symbol","clojure.error/symbol",1544821994));
var class$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21416__$1,new cljs.core.Keyword("clojure.error","class","clojure.error/class",278435890));
var cause = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21416__$1,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742));
var spec = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21416__$1,new cljs.core.Keyword("clojure.error","spec","clojure.error/spec",2055032595));
var loc = [cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var or__5002__auto__ = source;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "<cljs repl>";
}
})()),":",cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var or__5002__auto__ = line;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (1);
}
})()),(cljs.core.truth_(column)?[":",cljs.core.str.cljs$core$IFn$_invoke$arity$1(column)].join(''):"")].join('');
var class_name = cljs.core.name((function (){var or__5002__auto__ = class$;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "";
}
})());
var simple_class = class_name;
var cause_type = ((cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["RuntimeException",null,"Exception",null], null), null),simple_class))?"":[" (",simple_class,")"].join(''));
var format = goog.string.format;
var G__21431 = phase;
var G__21431__$1 = (((G__21431 instanceof cljs.core.Keyword))?G__21431.fqn:null);
switch (G__21431__$1) {
case "read-source":
return (format.cljs$core$IFn$_invoke$arity$3 ? format.cljs$core$IFn$_invoke$arity$3("Syntax error reading source at (%s).\n%s\n",loc,cause) : format.call(null, "Syntax error reading source at (%s).\n%s\n",loc,cause));

break;
case "macro-syntax-check":
var G__21434 = "Syntax error macroexpanding %sat (%s).\n%s";
var G__21435 = (cljs.core.truth_(symbol)?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)," "].join(''):"");
var G__21442 = loc;
var G__21443 = (cljs.core.truth_(spec)?(function (){var sb__5647__auto__ = (new goog.string.StringBuffer());
var _STAR_print_newline_STAR__orig_val__21446_21701 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_fn_STAR__orig_val__21447_21702 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_newline_STAR__temp_val__21448_21703 = true;
var _STAR_print_fn_STAR__temp_val__21449_21704 = (function (x__5648__auto__){
return sb__5647__auto__.append(x__5648__auto__);
});
(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__21448_21703);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__21449_21704);

try{cljs.spec.alpha.explain_out(cljs.core.update.cljs$core$IFn$_invoke$arity$3(spec,new cljs.core.Keyword("cljs.spec.alpha","problems","cljs.spec.alpha/problems",447400814),(function (probs){
return cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__21405_SHARP_){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__21405_SHARP_,new cljs.core.Keyword(null,"in","in",-1531184865));
}),probs);
}))
);
}finally {(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__21447_21702);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__21446_21701);
}
return cljs.core.str.cljs$core$IFn$_invoke$arity$1(sb__5647__auto__);
})():(format.cljs$core$IFn$_invoke$arity$2 ? format.cljs$core$IFn$_invoke$arity$2("%s\n",cause) : format.call(null, "%s\n",cause)));
return (format.cljs$core$IFn$_invoke$arity$4 ? format.cljs$core$IFn$_invoke$arity$4(G__21434,G__21435,G__21442,G__21443) : format.call(null, G__21434,G__21435,G__21442,G__21443));

break;
case "macroexpansion":
var G__21465 = "Unexpected error%s macroexpanding %sat (%s).\n%s\n";
var G__21466 = cause_type;
var G__21467 = (cljs.core.truth_(symbol)?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)," "].join(''):"");
var G__21468 = loc;
var G__21469 = cause;
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5(G__21465,G__21466,G__21467,G__21468,G__21469) : format.call(null, G__21465,G__21466,G__21467,G__21468,G__21469));

break;
case "compile-syntax-check":
var G__21471 = "Syntax error%s compiling %sat (%s).\n%s\n";
var G__21472 = cause_type;
var G__21473 = (cljs.core.truth_(symbol)?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)," "].join(''):"");
var G__21474 = loc;
var G__21475 = cause;
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5(G__21471,G__21472,G__21473,G__21474,G__21475) : format.call(null, G__21471,G__21472,G__21473,G__21474,G__21475));

break;
case "compilation":
var G__21477 = "Unexpected error%s compiling %sat (%s).\n%s\n";
var G__21478 = cause_type;
var G__21479 = (cljs.core.truth_(symbol)?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)," "].join(''):"");
var G__21480 = loc;
var G__21481 = cause;
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5(G__21477,G__21478,G__21479,G__21480,G__21481) : format.call(null, G__21477,G__21478,G__21479,G__21480,G__21481));

break;
case "read-eval-result":
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5("Error reading eval result%s at %s (%s).\n%s\n",cause_type,symbol,loc,cause) : format.call(null, "Error reading eval result%s at %s (%s).\n%s\n",cause_type,symbol,loc,cause));

break;
case "print-eval-result":
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5("Error printing return value%s at %s (%s).\n%s\n",cause_type,symbol,loc,cause) : format.call(null, "Error printing return value%s at %s (%s).\n%s\n",cause_type,symbol,loc,cause));

break;
case "execution":
if(cljs.core.truth_(spec)){
var G__21482 = "Execution error - invalid arguments to %s at (%s).\n%s";
var G__21483 = symbol;
var G__21484 = loc;
var G__21485 = (function (){var sb__5647__auto__ = (new goog.string.StringBuffer());
var _STAR_print_newline_STAR__orig_val__21486_21722 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_fn_STAR__orig_val__21487_21723 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_newline_STAR__temp_val__21488_21724 = true;
var _STAR_print_fn_STAR__temp_val__21489_21725 = (function (x__5648__auto__){
return sb__5647__auto__.append(x__5648__auto__);
});
(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__21488_21724);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__21489_21725);

try{cljs.spec.alpha.explain_out(cljs.core.update.cljs$core$IFn$_invoke$arity$3(spec,new cljs.core.Keyword("cljs.spec.alpha","problems","cljs.spec.alpha/problems",447400814),(function (probs){
return cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__21408_SHARP_){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__21408_SHARP_,new cljs.core.Keyword(null,"in","in",-1531184865));
}),probs);
}))
);
}finally {(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__21487_21723);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__21486_21722);
}
return cljs.core.str.cljs$core$IFn$_invoke$arity$1(sb__5647__auto__);
})();
return (format.cljs$core$IFn$_invoke$arity$4 ? format.cljs$core$IFn$_invoke$arity$4(G__21482,G__21483,G__21484,G__21485) : format.call(null, G__21482,G__21483,G__21484,G__21485));
} else {
var G__21502 = "Execution error%s at %s(%s).\n%s\n";
var G__21503 = cause_type;
var G__21504 = (cljs.core.truth_(symbol)?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)," "].join(''):"");
var G__21505 = loc;
var G__21506 = cause;
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5(G__21502,G__21503,G__21504,G__21505,G__21506) : format.call(null, G__21502,G__21503,G__21504,G__21505,G__21506));
}

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__21431__$1)].join('')));

}
});
cljs.repl.error__GT_str = (function cljs$repl$error__GT_str(error){
return cljs.repl.ex_str(cljs.repl.ex_triage(cljs.repl.Error__GT_map(error)));
});

//# sourceMappingURL=cljs.repl.js.map
