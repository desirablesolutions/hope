goog.provide('shadow.cljs.devtools.client.browser');
shadow.cljs.devtools.client.browser.devtools_msg = (function shadow$cljs$devtools$client$browser$devtools_msg(var_args){
var args__5732__auto__ = [];
var len__5726__auto___23730 = arguments.length;
var i__5727__auto___23731 = (0);
while(true){
if((i__5727__auto___23731 < len__5726__auto___23730)){
args__5732__auto__.push((arguments[i__5727__auto___23731]));

var G__23732 = (i__5727__auto___23731 + (1));
i__5727__auto___23731 = G__23732;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((1) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((1)),(0),null)):null);
return shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5733__auto__);
});

(shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic = (function (msg,args){
if(shadow.cljs.devtools.client.env.log){
if(cljs.core.seq(shadow.cljs.devtools.client.env.log_style)){
return console.log.apply(console,cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [["%cshadow-cljs: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg)].join(''),shadow.cljs.devtools.client.env.log_style], null),args)));
} else {
return console.log.apply(console,cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [["shadow-cljs: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg)].join('')], null),args)));
}
} else {
return null;
}
}));

(shadow.cljs.devtools.client.browser.devtools_msg.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(shadow.cljs.devtools.client.browser.devtools_msg.cljs$lang$applyTo = (function (seq23445){
var G__23446 = cljs.core.first(seq23445);
var seq23445__$1 = cljs.core.next(seq23445);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__23446,seq23445__$1);
}));

shadow.cljs.devtools.client.browser.script_eval = (function shadow$cljs$devtools$client$browser$script_eval(code){
return goog.globalEval(code);
});
shadow.cljs.devtools.client.browser.do_js_load = (function shadow$cljs$devtools$client$browser$do_js_load(sources){
var seq__23452 = cljs.core.seq(sources);
var chunk__23453 = null;
var count__23454 = (0);
var i__23455 = (0);
while(true){
if((i__23455 < count__23454)){
var map__23462 = chunk__23453.cljs$core$IIndexed$_nth$arity$2(null, i__23455);
var map__23462__$1 = cljs.core.__destructure_map(map__23462);
var src = map__23462__$1;
var resource_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23462__$1,new cljs.core.Keyword(null,"resource-id","resource-id",-1308422582));
var output_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23462__$1,new cljs.core.Keyword(null,"output-name","output-name",-1769107767));
var resource_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23462__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
var js = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23462__$1,new cljs.core.Keyword(null,"js","js",1768080579));
$CLJS.SHADOW_ENV.setLoaded(output_name);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load JS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([resource_name], 0));

shadow.cljs.devtools.client.env.before_load_src(src);

try{shadow.cljs.devtools.client.browser.script_eval([cljs.core.str.cljs$core$IFn$_invoke$arity$1(js),"\n//# sourceURL=",cljs.core.str.cljs$core$IFn$_invoke$arity$1($CLJS.SHADOW_ENV.scriptBase),cljs.core.str.cljs$core$IFn$_invoke$arity$1(output_name)].join(''));
}catch (e23463){var e_23733 = e23463;
if(shadow.cljs.devtools.client.env.log){
console.error(["Failed to load ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name)].join(''),e_23733);
} else {
}

throw (new Error(["Failed to load ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name),": ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(e_23733.message)].join('')));
}

var G__23734 = seq__23452;
var G__23735 = chunk__23453;
var G__23736 = count__23454;
var G__23737 = (i__23455 + (1));
seq__23452 = G__23734;
chunk__23453 = G__23735;
count__23454 = G__23736;
i__23455 = G__23737;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__23452);
if(temp__5804__auto__){
var seq__23452__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__23452__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__23452__$1);
var G__23738 = cljs.core.chunk_rest(seq__23452__$1);
var G__23739 = c__5525__auto__;
var G__23740 = cljs.core.count(c__5525__auto__);
var G__23741 = (0);
seq__23452 = G__23738;
chunk__23453 = G__23739;
count__23454 = G__23740;
i__23455 = G__23741;
continue;
} else {
var map__23464 = cljs.core.first(seq__23452__$1);
var map__23464__$1 = cljs.core.__destructure_map(map__23464);
var src = map__23464__$1;
var resource_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23464__$1,new cljs.core.Keyword(null,"resource-id","resource-id",-1308422582));
var output_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23464__$1,new cljs.core.Keyword(null,"output-name","output-name",-1769107767));
var resource_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23464__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
var js = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23464__$1,new cljs.core.Keyword(null,"js","js",1768080579));
$CLJS.SHADOW_ENV.setLoaded(output_name);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load JS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([resource_name], 0));

shadow.cljs.devtools.client.env.before_load_src(src);

try{shadow.cljs.devtools.client.browser.script_eval([cljs.core.str.cljs$core$IFn$_invoke$arity$1(js),"\n//# sourceURL=",cljs.core.str.cljs$core$IFn$_invoke$arity$1($CLJS.SHADOW_ENV.scriptBase),cljs.core.str.cljs$core$IFn$_invoke$arity$1(output_name)].join(''));
}catch (e23465){var e_23742 = e23465;
if(shadow.cljs.devtools.client.env.log){
console.error(["Failed to load ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name)].join(''),e_23742);
} else {
}

throw (new Error(["Failed to load ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name),": ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(e_23742.message)].join('')));
}

var G__23743 = cljs.core.next(seq__23452__$1);
var G__23744 = null;
var G__23745 = (0);
var G__23746 = (0);
seq__23452 = G__23743;
chunk__23453 = G__23744;
count__23454 = G__23745;
i__23455 = G__23746;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.cljs.devtools.client.browser.do_js_reload = (function shadow$cljs$devtools$client$browser$do_js_reload(msg,sources,complete_fn,failure_fn){
return shadow.cljs.devtools.client.env.do_js_reload.cljs$core$IFn$_invoke$arity$4(cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(msg,new cljs.core.Keyword(null,"log-missing-fn","log-missing-fn",732676765),(function (fn_sym){
return null;
}),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"log-call-async","log-call-async",183826192),(function (fn_sym){
return shadow.cljs.devtools.client.browser.devtools_msg(["call async ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym)].join(''));
}),new cljs.core.Keyword(null,"log-call","log-call",412404391),(function (fn_sym){
return shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym)].join(''));
})], 0)),(function (){
return shadow.cljs.devtools.client.browser.do_js_load(sources);
}),complete_fn,failure_fn);
});
/**
 * when (require '["some-str" :as x]) is done at the REPL we need to manually call the shadow.js.require for it
 * since the file only adds the shadow$provide. only need to do this for shadow-js.
 */
shadow.cljs.devtools.client.browser.do_js_requires = (function shadow$cljs$devtools$client$browser$do_js_requires(js_requires){
var seq__23466 = cljs.core.seq(js_requires);
var chunk__23467 = null;
var count__23468 = (0);
var i__23469 = (0);
while(true){
if((i__23469 < count__23468)){
var js_ns = chunk__23467.cljs$core$IIndexed$_nth$arity$2(null, i__23469);
var require_str_23747 = ["var ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(js_ns)," = shadow.js.require(\"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(js_ns),"\");"].join('');
shadow.cljs.devtools.client.browser.script_eval(require_str_23747);


var G__23748 = seq__23466;
var G__23749 = chunk__23467;
var G__23750 = count__23468;
var G__23751 = (i__23469 + (1));
seq__23466 = G__23748;
chunk__23467 = G__23749;
count__23468 = G__23750;
i__23469 = G__23751;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__23466);
if(temp__5804__auto__){
var seq__23466__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__23466__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__23466__$1);
var G__23752 = cljs.core.chunk_rest(seq__23466__$1);
var G__23753 = c__5525__auto__;
var G__23754 = cljs.core.count(c__5525__auto__);
var G__23755 = (0);
seq__23466 = G__23752;
chunk__23467 = G__23753;
count__23468 = G__23754;
i__23469 = G__23755;
continue;
} else {
var js_ns = cljs.core.first(seq__23466__$1);
var require_str_23756 = ["var ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(js_ns)," = shadow.js.require(\"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(js_ns),"\");"].join('');
shadow.cljs.devtools.client.browser.script_eval(require_str_23756);


var G__23757 = cljs.core.next(seq__23466__$1);
var G__23758 = null;
var G__23759 = (0);
var G__23760 = (0);
seq__23466 = G__23757;
chunk__23467 = G__23758;
count__23468 = G__23759;
i__23469 = G__23760;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.cljs.devtools.client.browser.handle_build_complete = (function shadow$cljs$devtools$client$browser$handle_build_complete(runtime,p__23471){
var map__23472 = p__23471;
var map__23472__$1 = cljs.core.__destructure_map(map__23472);
var msg = map__23472__$1;
var info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23472__$1,new cljs.core.Keyword(null,"info","info",-317069002));
var reload_info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23472__$1,new cljs.core.Keyword(null,"reload-info","reload-info",1648088086));
var warnings = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentVector.EMPTY,cljs.core.distinct.cljs$core$IFn$_invoke$arity$1((function (){var iter__5480__auto__ = (function shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__23473(s__23474){
return (new cljs.core.LazySeq(null,(function (){
var s__23474__$1 = s__23474;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__23474__$1);
if(temp__5804__auto__){
var xs__6360__auto__ = temp__5804__auto__;
var map__23479 = cljs.core.first(xs__6360__auto__);
var map__23479__$1 = cljs.core.__destructure_map(map__23479);
var src = map__23479__$1;
var resource_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23479__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
var warnings = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23479__$1,new cljs.core.Keyword(null,"warnings","warnings",-735437651));
if(cljs.core.not(new cljs.core.Keyword(null,"from-jar","from-jar",1050932827).cljs$core$IFn$_invoke$arity$1(src))){
var iterys__5476__auto__ = ((function (s__23474__$1,map__23479,map__23479__$1,src,resource_name,warnings,xs__6360__auto__,temp__5804__auto__,map__23472,map__23472__$1,msg,info,reload_info){
return (function shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__23473_$_iter__23475(s__23476){
return (new cljs.core.LazySeq(null,((function (s__23474__$1,map__23479,map__23479__$1,src,resource_name,warnings,xs__6360__auto__,temp__5804__auto__,map__23472,map__23472__$1,msg,info,reload_info){
return (function (){
var s__23476__$1 = s__23476;
while(true){
var temp__5804__auto____$1 = cljs.core.seq(s__23476__$1);
if(temp__5804__auto____$1){
var s__23476__$2 = temp__5804__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__23476__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__23476__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__23478 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__23477 = (0);
while(true){
if((i__23477 < size__5479__auto__)){
var warning = cljs.core._nth(c__5478__auto__,i__23477);
cljs.core.chunk_append(b__23478,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(warning,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100),resource_name));

var G__23761 = (i__23477 + (1));
i__23477 = G__23761;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__23478),shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__23473_$_iter__23475(cljs.core.chunk_rest(s__23476__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__23478),null);
}
} else {
var warning = cljs.core.first(s__23476__$2);
return cljs.core.cons(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(warning,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100),resource_name),shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__23473_$_iter__23475(cljs.core.rest(s__23476__$2)));
}
} else {
return null;
}
break;
}
});})(s__23474__$1,map__23479,map__23479__$1,src,resource_name,warnings,xs__6360__auto__,temp__5804__auto__,map__23472,map__23472__$1,msg,info,reload_info))
,null,null));
});})(s__23474__$1,map__23479,map__23479__$1,src,resource_name,warnings,xs__6360__auto__,temp__5804__auto__,map__23472,map__23472__$1,msg,info,reload_info))
;
var fs__5477__auto__ = cljs.core.seq(iterys__5476__auto__(warnings));
if(fs__5477__auto__){
return cljs.core.concat.cljs$core$IFn$_invoke$arity$2(fs__5477__auto__,shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__23473(cljs.core.rest(s__23474__$1)));
} else {
var G__23762 = cljs.core.rest(s__23474__$1);
s__23474__$1 = G__23762;
continue;
}
} else {
var G__23763 = cljs.core.rest(s__23474__$1);
s__23474__$1 = G__23763;
continue;
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(new cljs.core.Keyword(null,"sources","sources",-321166424).cljs$core$IFn$_invoke$arity$1(info));
})()));
if(shadow.cljs.devtools.client.env.log){
var seq__23480_23764 = cljs.core.seq(warnings);
var chunk__23481_23765 = null;
var count__23482_23766 = (0);
var i__23483_23767 = (0);
while(true){
if((i__23483_23767 < count__23482_23766)){
var map__23486_23768 = chunk__23481_23765.cljs$core$IIndexed$_nth$arity$2(null, i__23483_23767);
var map__23486_23769__$1 = cljs.core.__destructure_map(map__23486_23768);
var w_23770 = map__23486_23769__$1;
var msg_23771__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23486_23769__$1,new cljs.core.Keyword(null,"msg","msg",-1386103444));
var line_23772 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23486_23769__$1,new cljs.core.Keyword(null,"line","line",212345235));
var column_23773 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23486_23769__$1,new cljs.core.Keyword(null,"column","column",2078222095));
var resource_name_23774 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23486_23769__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
console.warn(["BUILD-WARNING in ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name_23774)," at [",cljs.core.str.cljs$core$IFn$_invoke$arity$1(line_23772),":",cljs.core.str.cljs$core$IFn$_invoke$arity$1(column_23773),"]\n\t",cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg_23771__$1)].join(''));


var G__23775 = seq__23480_23764;
var G__23776 = chunk__23481_23765;
var G__23777 = count__23482_23766;
var G__23778 = (i__23483_23767 + (1));
seq__23480_23764 = G__23775;
chunk__23481_23765 = G__23776;
count__23482_23766 = G__23777;
i__23483_23767 = G__23778;
continue;
} else {
var temp__5804__auto___23779 = cljs.core.seq(seq__23480_23764);
if(temp__5804__auto___23779){
var seq__23480_23780__$1 = temp__5804__auto___23779;
if(cljs.core.chunked_seq_QMARK_(seq__23480_23780__$1)){
var c__5525__auto___23781 = cljs.core.chunk_first(seq__23480_23780__$1);
var G__23782 = cljs.core.chunk_rest(seq__23480_23780__$1);
var G__23783 = c__5525__auto___23781;
var G__23784 = cljs.core.count(c__5525__auto___23781);
var G__23785 = (0);
seq__23480_23764 = G__23782;
chunk__23481_23765 = G__23783;
count__23482_23766 = G__23784;
i__23483_23767 = G__23785;
continue;
} else {
var map__23487_23786 = cljs.core.first(seq__23480_23780__$1);
var map__23487_23787__$1 = cljs.core.__destructure_map(map__23487_23786);
var w_23788 = map__23487_23787__$1;
var msg_23789__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23487_23787__$1,new cljs.core.Keyword(null,"msg","msg",-1386103444));
var line_23790 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23487_23787__$1,new cljs.core.Keyword(null,"line","line",212345235));
var column_23791 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23487_23787__$1,new cljs.core.Keyword(null,"column","column",2078222095));
var resource_name_23792 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23487_23787__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
console.warn(["BUILD-WARNING in ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name_23792)," at [",cljs.core.str.cljs$core$IFn$_invoke$arity$1(line_23790),":",cljs.core.str.cljs$core$IFn$_invoke$arity$1(column_23791),"]\n\t",cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg_23789__$1)].join(''));


var G__23793 = cljs.core.next(seq__23480_23780__$1);
var G__23794 = null;
var G__23795 = (0);
var G__23796 = (0);
seq__23480_23764 = G__23793;
chunk__23481_23765 = G__23794;
count__23482_23766 = G__23795;
i__23483_23767 = G__23796;
continue;
}
} else {
}
}
break;
}
} else {
}

if((!(shadow.cljs.devtools.client.env.autoload))){
return shadow.cljs.devtools.client.hud.load_end_success();
} else {
if(((cljs.core.empty_QMARK_(warnings)) || (shadow.cljs.devtools.client.env.ignore_warnings))){
var sources_to_get = shadow.cljs.devtools.client.env.filter_reload_sources(info,reload_info);
if(cljs.core.not(cljs.core.seq(sources_to_get))){
return shadow.cljs.devtools.client.hud.load_end_success();
} else {
if(cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"after-load","after-load",-1278503285)], null)))){
} else {
shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("reloading code but no :after-load hooks are configured!",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["https://shadow-cljs.github.io/docs/UsersGuide.html#_lifecycle_hooks"], 0));
}

return shadow.cljs.devtools.client.shared.load_sources(runtime,sources_to_get,(function (p1__23470_SHARP_){
return shadow.cljs.devtools.client.browser.do_js_reload(msg,p1__23470_SHARP_,shadow.cljs.devtools.client.hud.load_end_success,shadow.cljs.devtools.client.hud.load_failure);
}));
}
} else {
return null;
}
}
});
shadow.cljs.devtools.client.browser.page_load_uri = (cljs.core.truth_(goog.global.document)?goog.Uri.parse(document.location.href):null);
shadow.cljs.devtools.client.browser.match_paths = (function shadow$cljs$devtools$client$browser$match_paths(old,new$){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("file",shadow.cljs.devtools.client.browser.page_load_uri.getScheme())){
var rel_new = cljs.core.subs.cljs$core$IFn$_invoke$arity$2(new$,(1));
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(old,rel_new)) || (clojure.string.starts_with_QMARK_(old,[rel_new,"?"].join(''))))){
return rel_new;
} else {
return null;
}
} else {
var node_uri = goog.Uri.parse(old);
var node_uri_resolved = shadow.cljs.devtools.client.browser.page_load_uri.resolve(node_uri);
var node_abs = node_uri_resolved.getPath();
var and__5000__auto__ = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$1(shadow.cljs.devtools.client.browser.page_load_uri.hasSameDomainAs(node_uri))) || (cljs.core.not(node_uri.hasDomain())));
if(and__5000__auto__){
var and__5000__auto____$1 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(node_abs,new$);
if(and__5000__auto____$1){
return new$;
} else {
return and__5000__auto____$1;
}
} else {
return and__5000__auto__;
}
}
});
shadow.cljs.devtools.client.browser.handle_asset_update = (function shadow$cljs$devtools$client$browser$handle_asset_update(p__23488){
var map__23489 = p__23488;
var map__23489__$1 = cljs.core.__destructure_map(map__23489);
var msg = map__23489__$1;
var updates = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23489__$1,new cljs.core.Keyword(null,"updates","updates",2013983452));
var reload_info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23489__$1,new cljs.core.Keyword(null,"reload-info","reload-info",1648088086));
var seq__23490 = cljs.core.seq(updates);
var chunk__23492 = null;
var count__23493 = (0);
var i__23494 = (0);
while(true){
if((i__23494 < count__23493)){
var path = chunk__23492.cljs$core$IIndexed$_nth$arity$2(null, i__23494);
if(clojure.string.ends_with_QMARK_(path,"css")){
var seq__23604_23797 = cljs.core.seq(cljs.core.array_seq.cljs$core$IFn$_invoke$arity$1(document.querySelectorAll("link[rel=\"stylesheet\"]")));
var chunk__23608_23798 = null;
var count__23609_23799 = (0);
var i__23610_23800 = (0);
while(true){
if((i__23610_23800 < count__23609_23799)){
var node_23801 = chunk__23608_23798.cljs$core$IIndexed$_nth$arity$2(null, i__23610_23800);
if(cljs.core.not(node_23801.shadow$old)){
var path_match_23802 = shadow.cljs.devtools.client.browser.match_paths(node_23801.getAttribute("href"),path);
if(cljs.core.truth_(path_match_23802)){
var new_link_23803 = (function (){var G__23636 = node_23801.cloneNode(true);
G__23636.setAttribute("href",[cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_match_23802),"?r=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand.cljs$core$IFn$_invoke$arity$0())].join(''));

return G__23636;
})();
(node_23801.shadow$old = true);

(new_link_23803.onload = ((function (seq__23604_23797,chunk__23608_23798,count__23609_23799,i__23610_23800,seq__23490,chunk__23492,count__23493,i__23494,new_link_23803,path_match_23802,node_23801,path,map__23489,map__23489__$1,msg,updates,reload_info){
return (function (e){
var seq__23637_23804 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"asset-load","asset-load",-1925902322)], null)));
var chunk__23639_23805 = null;
var count__23640_23806 = (0);
var i__23641_23807 = (0);
while(true){
if((i__23641_23807 < count__23640_23806)){
var map__23645_23808 = chunk__23639_23805.cljs$core$IIndexed$_nth$arity$2(null, i__23641_23807);
var map__23645_23809__$1 = cljs.core.__destructure_map(map__23645_23808);
var task_23810 = map__23645_23809__$1;
var fn_str_23811 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23645_23809__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_23812 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23645_23809__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_23813 = goog.getObjectByName(fn_str_23811,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_23812)].join(''));

(fn_obj_23813.cljs$core$IFn$_invoke$arity$2 ? fn_obj_23813.cljs$core$IFn$_invoke$arity$2(path,new_link_23803) : fn_obj_23813.call(null, path,new_link_23803));


var G__23814 = seq__23637_23804;
var G__23815 = chunk__23639_23805;
var G__23816 = count__23640_23806;
var G__23817 = (i__23641_23807 + (1));
seq__23637_23804 = G__23814;
chunk__23639_23805 = G__23815;
count__23640_23806 = G__23816;
i__23641_23807 = G__23817;
continue;
} else {
var temp__5804__auto___23818 = cljs.core.seq(seq__23637_23804);
if(temp__5804__auto___23818){
var seq__23637_23819__$1 = temp__5804__auto___23818;
if(cljs.core.chunked_seq_QMARK_(seq__23637_23819__$1)){
var c__5525__auto___23820 = cljs.core.chunk_first(seq__23637_23819__$1);
var G__23821 = cljs.core.chunk_rest(seq__23637_23819__$1);
var G__23822 = c__5525__auto___23820;
var G__23823 = cljs.core.count(c__5525__auto___23820);
var G__23824 = (0);
seq__23637_23804 = G__23821;
chunk__23639_23805 = G__23822;
count__23640_23806 = G__23823;
i__23641_23807 = G__23824;
continue;
} else {
var map__23646_23825 = cljs.core.first(seq__23637_23819__$1);
var map__23646_23826__$1 = cljs.core.__destructure_map(map__23646_23825);
var task_23827 = map__23646_23826__$1;
var fn_str_23828 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23646_23826__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_23829 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23646_23826__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_23830 = goog.getObjectByName(fn_str_23828,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_23829)].join(''));

(fn_obj_23830.cljs$core$IFn$_invoke$arity$2 ? fn_obj_23830.cljs$core$IFn$_invoke$arity$2(path,new_link_23803) : fn_obj_23830.call(null, path,new_link_23803));


var G__23831 = cljs.core.next(seq__23637_23819__$1);
var G__23832 = null;
var G__23833 = (0);
var G__23834 = (0);
seq__23637_23804 = G__23831;
chunk__23639_23805 = G__23832;
count__23640_23806 = G__23833;
i__23641_23807 = G__23834;
continue;
}
} else {
}
}
break;
}

return goog.dom.removeNode(node_23801);
});})(seq__23604_23797,chunk__23608_23798,count__23609_23799,i__23610_23800,seq__23490,chunk__23492,count__23493,i__23494,new_link_23803,path_match_23802,node_23801,path,map__23489,map__23489__$1,msg,updates,reload_info))
);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load CSS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path_match_23802], 0));

goog.dom.insertSiblingAfter(new_link_23803,node_23801);


var G__23835 = seq__23604_23797;
var G__23836 = chunk__23608_23798;
var G__23837 = count__23609_23799;
var G__23838 = (i__23610_23800 + (1));
seq__23604_23797 = G__23835;
chunk__23608_23798 = G__23836;
count__23609_23799 = G__23837;
i__23610_23800 = G__23838;
continue;
} else {
var G__23839 = seq__23604_23797;
var G__23840 = chunk__23608_23798;
var G__23841 = count__23609_23799;
var G__23842 = (i__23610_23800 + (1));
seq__23604_23797 = G__23839;
chunk__23608_23798 = G__23840;
count__23609_23799 = G__23841;
i__23610_23800 = G__23842;
continue;
}
} else {
var G__23843 = seq__23604_23797;
var G__23844 = chunk__23608_23798;
var G__23845 = count__23609_23799;
var G__23846 = (i__23610_23800 + (1));
seq__23604_23797 = G__23843;
chunk__23608_23798 = G__23844;
count__23609_23799 = G__23845;
i__23610_23800 = G__23846;
continue;
}
} else {
var temp__5804__auto___23847 = cljs.core.seq(seq__23604_23797);
if(temp__5804__auto___23847){
var seq__23604_23848__$1 = temp__5804__auto___23847;
if(cljs.core.chunked_seq_QMARK_(seq__23604_23848__$1)){
var c__5525__auto___23849 = cljs.core.chunk_first(seq__23604_23848__$1);
var G__23850 = cljs.core.chunk_rest(seq__23604_23848__$1);
var G__23851 = c__5525__auto___23849;
var G__23852 = cljs.core.count(c__5525__auto___23849);
var G__23853 = (0);
seq__23604_23797 = G__23850;
chunk__23608_23798 = G__23851;
count__23609_23799 = G__23852;
i__23610_23800 = G__23853;
continue;
} else {
var node_23854 = cljs.core.first(seq__23604_23848__$1);
if(cljs.core.not(node_23854.shadow$old)){
var path_match_23855 = shadow.cljs.devtools.client.browser.match_paths(node_23854.getAttribute("href"),path);
if(cljs.core.truth_(path_match_23855)){
var new_link_23856 = (function (){var G__23647 = node_23854.cloneNode(true);
G__23647.setAttribute("href",[cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_match_23855),"?r=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand.cljs$core$IFn$_invoke$arity$0())].join(''));

return G__23647;
})();
(node_23854.shadow$old = true);

(new_link_23856.onload = ((function (seq__23604_23797,chunk__23608_23798,count__23609_23799,i__23610_23800,seq__23490,chunk__23492,count__23493,i__23494,new_link_23856,path_match_23855,node_23854,seq__23604_23848__$1,temp__5804__auto___23847,path,map__23489,map__23489__$1,msg,updates,reload_info){
return (function (e){
var seq__23648_23857 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"asset-load","asset-load",-1925902322)], null)));
var chunk__23650_23858 = null;
var count__23651_23859 = (0);
var i__23652_23860 = (0);
while(true){
if((i__23652_23860 < count__23651_23859)){
var map__23656_23861 = chunk__23650_23858.cljs$core$IIndexed$_nth$arity$2(null, i__23652_23860);
var map__23656_23862__$1 = cljs.core.__destructure_map(map__23656_23861);
var task_23863 = map__23656_23862__$1;
var fn_str_23864 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23656_23862__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_23865 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23656_23862__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_23866 = goog.getObjectByName(fn_str_23864,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_23865)].join(''));

(fn_obj_23866.cljs$core$IFn$_invoke$arity$2 ? fn_obj_23866.cljs$core$IFn$_invoke$arity$2(path,new_link_23856) : fn_obj_23866.call(null, path,new_link_23856));


var G__23867 = seq__23648_23857;
var G__23868 = chunk__23650_23858;
var G__23869 = count__23651_23859;
var G__23870 = (i__23652_23860 + (1));
seq__23648_23857 = G__23867;
chunk__23650_23858 = G__23868;
count__23651_23859 = G__23869;
i__23652_23860 = G__23870;
continue;
} else {
var temp__5804__auto___23871__$1 = cljs.core.seq(seq__23648_23857);
if(temp__5804__auto___23871__$1){
var seq__23648_23872__$1 = temp__5804__auto___23871__$1;
if(cljs.core.chunked_seq_QMARK_(seq__23648_23872__$1)){
var c__5525__auto___23873 = cljs.core.chunk_first(seq__23648_23872__$1);
var G__23874 = cljs.core.chunk_rest(seq__23648_23872__$1);
var G__23875 = c__5525__auto___23873;
var G__23876 = cljs.core.count(c__5525__auto___23873);
var G__23877 = (0);
seq__23648_23857 = G__23874;
chunk__23650_23858 = G__23875;
count__23651_23859 = G__23876;
i__23652_23860 = G__23877;
continue;
} else {
var map__23657_23878 = cljs.core.first(seq__23648_23872__$1);
var map__23657_23879__$1 = cljs.core.__destructure_map(map__23657_23878);
var task_23880 = map__23657_23879__$1;
var fn_str_23881 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23657_23879__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_23882 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23657_23879__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_23883 = goog.getObjectByName(fn_str_23881,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_23882)].join(''));

(fn_obj_23883.cljs$core$IFn$_invoke$arity$2 ? fn_obj_23883.cljs$core$IFn$_invoke$arity$2(path,new_link_23856) : fn_obj_23883.call(null, path,new_link_23856));


var G__23884 = cljs.core.next(seq__23648_23872__$1);
var G__23885 = null;
var G__23886 = (0);
var G__23887 = (0);
seq__23648_23857 = G__23884;
chunk__23650_23858 = G__23885;
count__23651_23859 = G__23886;
i__23652_23860 = G__23887;
continue;
}
} else {
}
}
break;
}

return goog.dom.removeNode(node_23854);
});})(seq__23604_23797,chunk__23608_23798,count__23609_23799,i__23610_23800,seq__23490,chunk__23492,count__23493,i__23494,new_link_23856,path_match_23855,node_23854,seq__23604_23848__$1,temp__5804__auto___23847,path,map__23489,map__23489__$1,msg,updates,reload_info))
);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load CSS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path_match_23855], 0));

goog.dom.insertSiblingAfter(new_link_23856,node_23854);


var G__23888 = cljs.core.next(seq__23604_23848__$1);
var G__23889 = null;
var G__23890 = (0);
var G__23891 = (0);
seq__23604_23797 = G__23888;
chunk__23608_23798 = G__23889;
count__23609_23799 = G__23890;
i__23610_23800 = G__23891;
continue;
} else {
var G__23892 = cljs.core.next(seq__23604_23848__$1);
var G__23893 = null;
var G__23894 = (0);
var G__23895 = (0);
seq__23604_23797 = G__23892;
chunk__23608_23798 = G__23893;
count__23609_23799 = G__23894;
i__23610_23800 = G__23895;
continue;
}
} else {
var G__23896 = cljs.core.next(seq__23604_23848__$1);
var G__23897 = null;
var G__23898 = (0);
var G__23899 = (0);
seq__23604_23797 = G__23896;
chunk__23608_23798 = G__23897;
count__23609_23799 = G__23898;
i__23610_23800 = G__23899;
continue;
}
}
} else {
}
}
break;
}


var G__23900 = seq__23490;
var G__23901 = chunk__23492;
var G__23902 = count__23493;
var G__23903 = (i__23494 + (1));
seq__23490 = G__23900;
chunk__23492 = G__23901;
count__23493 = G__23902;
i__23494 = G__23903;
continue;
} else {
var G__23904 = seq__23490;
var G__23905 = chunk__23492;
var G__23906 = count__23493;
var G__23907 = (i__23494 + (1));
seq__23490 = G__23904;
chunk__23492 = G__23905;
count__23493 = G__23906;
i__23494 = G__23907;
continue;
}
} else {
var temp__5804__auto__ = cljs.core.seq(seq__23490);
if(temp__5804__auto__){
var seq__23490__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__23490__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__23490__$1);
var G__23908 = cljs.core.chunk_rest(seq__23490__$1);
var G__23909 = c__5525__auto__;
var G__23910 = cljs.core.count(c__5525__auto__);
var G__23911 = (0);
seq__23490 = G__23908;
chunk__23492 = G__23909;
count__23493 = G__23910;
i__23494 = G__23911;
continue;
} else {
var path = cljs.core.first(seq__23490__$1);
if(clojure.string.ends_with_QMARK_(path,"css")){
var seq__23658_23912 = cljs.core.seq(cljs.core.array_seq.cljs$core$IFn$_invoke$arity$1(document.querySelectorAll("link[rel=\"stylesheet\"]")));
var chunk__23662_23913 = null;
var count__23663_23914 = (0);
var i__23664_23915 = (0);
while(true){
if((i__23664_23915 < count__23663_23914)){
var node_23916 = chunk__23662_23913.cljs$core$IIndexed$_nth$arity$2(null, i__23664_23915);
if(cljs.core.not(node_23916.shadow$old)){
var path_match_23917 = shadow.cljs.devtools.client.browser.match_paths(node_23916.getAttribute("href"),path);
if(cljs.core.truth_(path_match_23917)){
var new_link_23918 = (function (){var G__23690 = node_23916.cloneNode(true);
G__23690.setAttribute("href",[cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_match_23917),"?r=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand.cljs$core$IFn$_invoke$arity$0())].join(''));

return G__23690;
})();
(node_23916.shadow$old = true);

(new_link_23918.onload = ((function (seq__23658_23912,chunk__23662_23913,count__23663_23914,i__23664_23915,seq__23490,chunk__23492,count__23493,i__23494,new_link_23918,path_match_23917,node_23916,path,seq__23490__$1,temp__5804__auto__,map__23489,map__23489__$1,msg,updates,reload_info){
return (function (e){
var seq__23691_23919 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"asset-load","asset-load",-1925902322)], null)));
var chunk__23693_23920 = null;
var count__23694_23921 = (0);
var i__23695_23922 = (0);
while(true){
if((i__23695_23922 < count__23694_23921)){
var map__23699_23923 = chunk__23693_23920.cljs$core$IIndexed$_nth$arity$2(null, i__23695_23922);
var map__23699_23924__$1 = cljs.core.__destructure_map(map__23699_23923);
var task_23925 = map__23699_23924__$1;
var fn_str_23926 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23699_23924__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_23927 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23699_23924__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_23928 = goog.getObjectByName(fn_str_23926,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_23927)].join(''));

(fn_obj_23928.cljs$core$IFn$_invoke$arity$2 ? fn_obj_23928.cljs$core$IFn$_invoke$arity$2(path,new_link_23918) : fn_obj_23928.call(null, path,new_link_23918));


var G__23929 = seq__23691_23919;
var G__23930 = chunk__23693_23920;
var G__23931 = count__23694_23921;
var G__23932 = (i__23695_23922 + (1));
seq__23691_23919 = G__23929;
chunk__23693_23920 = G__23930;
count__23694_23921 = G__23931;
i__23695_23922 = G__23932;
continue;
} else {
var temp__5804__auto___23933__$1 = cljs.core.seq(seq__23691_23919);
if(temp__5804__auto___23933__$1){
var seq__23691_23934__$1 = temp__5804__auto___23933__$1;
if(cljs.core.chunked_seq_QMARK_(seq__23691_23934__$1)){
var c__5525__auto___23935 = cljs.core.chunk_first(seq__23691_23934__$1);
var G__23936 = cljs.core.chunk_rest(seq__23691_23934__$1);
var G__23937 = c__5525__auto___23935;
var G__23938 = cljs.core.count(c__5525__auto___23935);
var G__23939 = (0);
seq__23691_23919 = G__23936;
chunk__23693_23920 = G__23937;
count__23694_23921 = G__23938;
i__23695_23922 = G__23939;
continue;
} else {
var map__23700_23940 = cljs.core.first(seq__23691_23934__$1);
var map__23700_23941__$1 = cljs.core.__destructure_map(map__23700_23940);
var task_23942 = map__23700_23941__$1;
var fn_str_23943 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23700_23941__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_23944 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23700_23941__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_23945 = goog.getObjectByName(fn_str_23943,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_23944)].join(''));

(fn_obj_23945.cljs$core$IFn$_invoke$arity$2 ? fn_obj_23945.cljs$core$IFn$_invoke$arity$2(path,new_link_23918) : fn_obj_23945.call(null, path,new_link_23918));


var G__23946 = cljs.core.next(seq__23691_23934__$1);
var G__23947 = null;
var G__23948 = (0);
var G__23949 = (0);
seq__23691_23919 = G__23946;
chunk__23693_23920 = G__23947;
count__23694_23921 = G__23948;
i__23695_23922 = G__23949;
continue;
}
} else {
}
}
break;
}

return goog.dom.removeNode(node_23916);
});})(seq__23658_23912,chunk__23662_23913,count__23663_23914,i__23664_23915,seq__23490,chunk__23492,count__23493,i__23494,new_link_23918,path_match_23917,node_23916,path,seq__23490__$1,temp__5804__auto__,map__23489,map__23489__$1,msg,updates,reload_info))
);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load CSS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path_match_23917], 0));

goog.dom.insertSiblingAfter(new_link_23918,node_23916);


var G__23950 = seq__23658_23912;
var G__23951 = chunk__23662_23913;
var G__23952 = count__23663_23914;
var G__23953 = (i__23664_23915 + (1));
seq__23658_23912 = G__23950;
chunk__23662_23913 = G__23951;
count__23663_23914 = G__23952;
i__23664_23915 = G__23953;
continue;
} else {
var G__23954 = seq__23658_23912;
var G__23955 = chunk__23662_23913;
var G__23956 = count__23663_23914;
var G__23957 = (i__23664_23915 + (1));
seq__23658_23912 = G__23954;
chunk__23662_23913 = G__23955;
count__23663_23914 = G__23956;
i__23664_23915 = G__23957;
continue;
}
} else {
var G__23958 = seq__23658_23912;
var G__23959 = chunk__23662_23913;
var G__23960 = count__23663_23914;
var G__23961 = (i__23664_23915 + (1));
seq__23658_23912 = G__23958;
chunk__23662_23913 = G__23959;
count__23663_23914 = G__23960;
i__23664_23915 = G__23961;
continue;
}
} else {
var temp__5804__auto___23962__$1 = cljs.core.seq(seq__23658_23912);
if(temp__5804__auto___23962__$1){
var seq__23658_23963__$1 = temp__5804__auto___23962__$1;
if(cljs.core.chunked_seq_QMARK_(seq__23658_23963__$1)){
var c__5525__auto___23964 = cljs.core.chunk_first(seq__23658_23963__$1);
var G__23965 = cljs.core.chunk_rest(seq__23658_23963__$1);
var G__23966 = c__5525__auto___23964;
var G__23967 = cljs.core.count(c__5525__auto___23964);
var G__23968 = (0);
seq__23658_23912 = G__23965;
chunk__23662_23913 = G__23966;
count__23663_23914 = G__23967;
i__23664_23915 = G__23968;
continue;
} else {
var node_23969 = cljs.core.first(seq__23658_23963__$1);
if(cljs.core.not(node_23969.shadow$old)){
var path_match_23970 = shadow.cljs.devtools.client.browser.match_paths(node_23969.getAttribute("href"),path);
if(cljs.core.truth_(path_match_23970)){
var new_link_23971 = (function (){var G__23701 = node_23969.cloneNode(true);
G__23701.setAttribute("href",[cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_match_23970),"?r=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand.cljs$core$IFn$_invoke$arity$0())].join(''));

return G__23701;
})();
(node_23969.shadow$old = true);

(new_link_23971.onload = ((function (seq__23658_23912,chunk__23662_23913,count__23663_23914,i__23664_23915,seq__23490,chunk__23492,count__23493,i__23494,new_link_23971,path_match_23970,node_23969,seq__23658_23963__$1,temp__5804__auto___23962__$1,path,seq__23490__$1,temp__5804__auto__,map__23489,map__23489__$1,msg,updates,reload_info){
return (function (e){
var seq__23702_23972 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"asset-load","asset-load",-1925902322)], null)));
var chunk__23704_23973 = null;
var count__23705_23974 = (0);
var i__23706_23975 = (0);
while(true){
if((i__23706_23975 < count__23705_23974)){
var map__23710_23976 = chunk__23704_23973.cljs$core$IIndexed$_nth$arity$2(null, i__23706_23975);
var map__23710_23977__$1 = cljs.core.__destructure_map(map__23710_23976);
var task_23978 = map__23710_23977__$1;
var fn_str_23979 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23710_23977__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_23980 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23710_23977__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_23981 = goog.getObjectByName(fn_str_23979,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_23980)].join(''));

(fn_obj_23981.cljs$core$IFn$_invoke$arity$2 ? fn_obj_23981.cljs$core$IFn$_invoke$arity$2(path,new_link_23971) : fn_obj_23981.call(null, path,new_link_23971));


var G__23982 = seq__23702_23972;
var G__23983 = chunk__23704_23973;
var G__23984 = count__23705_23974;
var G__23985 = (i__23706_23975 + (1));
seq__23702_23972 = G__23982;
chunk__23704_23973 = G__23983;
count__23705_23974 = G__23984;
i__23706_23975 = G__23985;
continue;
} else {
var temp__5804__auto___23986__$2 = cljs.core.seq(seq__23702_23972);
if(temp__5804__auto___23986__$2){
var seq__23702_23987__$1 = temp__5804__auto___23986__$2;
if(cljs.core.chunked_seq_QMARK_(seq__23702_23987__$1)){
var c__5525__auto___23988 = cljs.core.chunk_first(seq__23702_23987__$1);
var G__23989 = cljs.core.chunk_rest(seq__23702_23987__$1);
var G__23990 = c__5525__auto___23988;
var G__23991 = cljs.core.count(c__5525__auto___23988);
var G__23992 = (0);
seq__23702_23972 = G__23989;
chunk__23704_23973 = G__23990;
count__23705_23974 = G__23991;
i__23706_23975 = G__23992;
continue;
} else {
var map__23711_23993 = cljs.core.first(seq__23702_23987__$1);
var map__23711_23994__$1 = cljs.core.__destructure_map(map__23711_23993);
var task_23995 = map__23711_23994__$1;
var fn_str_23996 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23711_23994__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_23997 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23711_23994__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_23998 = goog.getObjectByName(fn_str_23996,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_23997)].join(''));

(fn_obj_23998.cljs$core$IFn$_invoke$arity$2 ? fn_obj_23998.cljs$core$IFn$_invoke$arity$2(path,new_link_23971) : fn_obj_23998.call(null, path,new_link_23971));


var G__23999 = cljs.core.next(seq__23702_23987__$1);
var G__24000 = null;
var G__24001 = (0);
var G__24002 = (0);
seq__23702_23972 = G__23999;
chunk__23704_23973 = G__24000;
count__23705_23974 = G__24001;
i__23706_23975 = G__24002;
continue;
}
} else {
}
}
break;
}

return goog.dom.removeNode(node_23969);
});})(seq__23658_23912,chunk__23662_23913,count__23663_23914,i__23664_23915,seq__23490,chunk__23492,count__23493,i__23494,new_link_23971,path_match_23970,node_23969,seq__23658_23963__$1,temp__5804__auto___23962__$1,path,seq__23490__$1,temp__5804__auto__,map__23489,map__23489__$1,msg,updates,reload_info))
);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load CSS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path_match_23970], 0));

goog.dom.insertSiblingAfter(new_link_23971,node_23969);


var G__24003 = cljs.core.next(seq__23658_23963__$1);
var G__24004 = null;
var G__24005 = (0);
var G__24006 = (0);
seq__23658_23912 = G__24003;
chunk__23662_23913 = G__24004;
count__23663_23914 = G__24005;
i__23664_23915 = G__24006;
continue;
} else {
var G__24007 = cljs.core.next(seq__23658_23963__$1);
var G__24008 = null;
var G__24009 = (0);
var G__24010 = (0);
seq__23658_23912 = G__24007;
chunk__23662_23913 = G__24008;
count__23663_23914 = G__24009;
i__23664_23915 = G__24010;
continue;
}
} else {
var G__24011 = cljs.core.next(seq__23658_23963__$1);
var G__24012 = null;
var G__24013 = (0);
var G__24014 = (0);
seq__23658_23912 = G__24011;
chunk__23662_23913 = G__24012;
count__23663_23914 = G__24013;
i__23664_23915 = G__24014;
continue;
}
}
} else {
}
}
break;
}


var G__24015 = cljs.core.next(seq__23490__$1);
var G__24016 = null;
var G__24017 = (0);
var G__24018 = (0);
seq__23490 = G__24015;
chunk__23492 = G__24016;
count__23493 = G__24017;
i__23494 = G__24018;
continue;
} else {
var G__24019 = cljs.core.next(seq__23490__$1);
var G__24020 = null;
var G__24021 = (0);
var G__24022 = (0);
seq__23490 = G__24019;
chunk__23492 = G__24020;
count__23493 = G__24021;
i__23494 = G__24022;
continue;
}
}
} else {
return null;
}
}
break;
}
});
shadow.cljs.devtools.client.browser.global_eval = (function shadow$cljs$devtools$client$browser$global_eval(js){
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2("undefined",typeof(module))){
return eval(js);
} else {
return (0,eval)(js);;
}
});
shadow.cljs.devtools.client.browser.runtime_info = (((typeof SHADOW_CONFIG !== 'undefined'))?shadow.json.to_clj.cljs$core$IFn$_invoke$arity$1(SHADOW_CONFIG):null);
shadow.cljs.devtools.client.browser.client_info = cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([shadow.cljs.devtools.client.browser.runtime_info,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"host","host",-1558485167),(cljs.core.truth_(goog.global.document)?new cljs.core.Keyword(null,"browser","browser",828191719):new cljs.core.Keyword(null,"browser-worker","browser-worker",1638998282)),new cljs.core.Keyword(null,"user-agent","user-agent",1220426212),[(cljs.core.truth_(goog.userAgent.OPERA)?"Opera":(cljs.core.truth_(goog.userAgent.product.CHROME)?"Chrome":(cljs.core.truth_(goog.userAgent.IE)?"MSIE":(cljs.core.truth_(goog.userAgent.EDGE)?"Edge":(cljs.core.truth_(goog.userAgent.GECKO)?"Firefox":(cljs.core.truth_(goog.userAgent.SAFARI)?"Safari":(cljs.core.truth_(goog.userAgent.WEBKIT)?"Webkit":null)))))))," ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(goog.userAgent.VERSION)," [",cljs.core.str.cljs$core$IFn$_invoke$arity$1(goog.userAgent.PLATFORM),"]"].join(''),new cljs.core.Keyword(null,"dom","dom",-1236537922),(!((goog.global.document == null)))], null)], 0));
if((typeof shadow !== 'undefined') && (typeof shadow.cljs !== 'undefined') && (typeof shadow.cljs.devtools !== 'undefined') && (typeof shadow.cljs.devtools.client !== 'undefined') && (typeof shadow.cljs.devtools.client.browser !== 'undefined') && (typeof shadow.cljs.devtools.client.browser.ws_was_welcome_ref !== 'undefined')){
} else {
shadow.cljs.devtools.client.browser.ws_was_welcome_ref = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(false);
}
if(((shadow.cljs.devtools.client.env.enabled) && ((shadow.cljs.devtools.client.env.worker_client_id > (0))))){
(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$remote$runtime$api$IEvalJS$ = cljs.core.PROTOCOL_SENTINEL);

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$remote$runtime$api$IEvalJS$_js_eval$arity$2 = (function (this$,code){
var this$__$1 = this;
return shadow.cljs.devtools.client.browser.global_eval(code);
}));

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$cljs$devtools$client$shared$IHostSpecific$ = cljs.core.PROTOCOL_SENTINEL);

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$cljs$devtools$client$shared$IHostSpecific$do_invoke$arity$3 = (function (this$,ns,p__23712){
var map__23713 = p__23712;
var map__23713__$1 = cljs.core.__destructure_map(map__23713);
var js = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23713__$1,new cljs.core.Keyword(null,"js","js",1768080579));
var this$__$1 = this;
return shadow.cljs.devtools.client.browser.global_eval(js);
}));

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$cljs$devtools$client$shared$IHostSpecific$do_repl_init$arity$4 = (function (runtime,p__23714,done,error){
var map__23715 = p__23714;
var map__23715__$1 = cljs.core.__destructure_map(map__23715);
var repl_sources = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23715__$1,new cljs.core.Keyword(null,"repl-sources","repl-sources",723867535));
var runtime__$1 = this;
return shadow.cljs.devtools.client.shared.load_sources(runtime__$1,cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentVector.EMPTY,cljs.core.remove.cljs$core$IFn$_invoke$arity$2(shadow.cljs.devtools.client.env.src_is_loaded_QMARK_,repl_sources)),(function (sources){
shadow.cljs.devtools.client.browser.do_js_load(sources);

return (done.cljs$core$IFn$_invoke$arity$0 ? done.cljs$core$IFn$_invoke$arity$0() : done.call(null, ));
}));
}));

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$cljs$devtools$client$shared$IHostSpecific$do_repl_require$arity$4 = (function (runtime,p__23716,done,error){
var map__23717 = p__23716;
var map__23717__$1 = cljs.core.__destructure_map(map__23717);
var msg = map__23717__$1;
var sources = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23717__$1,new cljs.core.Keyword(null,"sources","sources",-321166424));
var reload_namespaces = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23717__$1,new cljs.core.Keyword(null,"reload-namespaces","reload-namespaces",250210134));
var js_requires = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23717__$1,new cljs.core.Keyword(null,"js-requires","js-requires",-1311472051));
var runtime__$1 = this;
var sources_to_load = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentVector.EMPTY,cljs.core.remove.cljs$core$IFn$_invoke$arity$2((function (p__23718){
var map__23719 = p__23718;
var map__23719__$1 = cljs.core.__destructure_map(map__23719);
var src = map__23719__$1;
var provides = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23719__$1,new cljs.core.Keyword(null,"provides","provides",-1634397992));
var and__5000__auto__ = shadow.cljs.devtools.client.env.src_is_loaded_QMARK_(src);
if(cljs.core.truth_(and__5000__auto__)){
return cljs.core.not(cljs.core.some(reload_namespaces,provides));
} else {
return and__5000__auto__;
}
}),sources));
if(cljs.core.not(cljs.core.seq(sources_to_load))){
var G__23720 = cljs.core.PersistentVector.EMPTY;
return (done.cljs$core$IFn$_invoke$arity$1 ? done.cljs$core$IFn$_invoke$arity$1(G__23720) : done.call(null, G__23720));
} else {
return shadow.remote.runtime.shared.call.cljs$core$IFn$_invoke$arity$3(runtime__$1,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"cljs-load-sources","cljs-load-sources",-1458295962),new cljs.core.Keyword(null,"to","to",192099007),shadow.cljs.devtools.client.env.worker_client_id,new cljs.core.Keyword(null,"sources","sources",-321166424),cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentVector.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"resource-id","resource-id",-1308422582)),sources_to_load)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"cljs-sources","cljs-sources",31121610),(function (p__23721){
var map__23722 = p__23721;
var map__23722__$1 = cljs.core.__destructure_map(map__23722);
var msg__$1 = map__23722__$1;
var sources__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23722__$1,new cljs.core.Keyword(null,"sources","sources",-321166424));
try{shadow.cljs.devtools.client.browser.do_js_load(sources__$1);

if(cljs.core.seq(js_requires)){
shadow.cljs.devtools.client.browser.do_js_requires(js_requires);
} else {
}

return (done.cljs$core$IFn$_invoke$arity$1 ? done.cljs$core$IFn$_invoke$arity$1(sources_to_load) : done.call(null, sources_to_load));
}catch (e23723){var ex = e23723;
return (error.cljs$core$IFn$_invoke$arity$1 ? error.cljs$core$IFn$_invoke$arity$1(ex) : error.call(null, ex));
}})], null));
}
}));

shadow.cljs.devtools.client.shared.add_plugin_BANG_(new cljs.core.Keyword("shadow.cljs.devtools.client.browser","client","shadow.cljs.devtools.client.browser/client",-1461019282),cljs.core.PersistentHashSet.EMPTY,(function (p__23724){
var map__23725 = p__23724;
var map__23725__$1 = cljs.core.__destructure_map(map__23725);
var env = map__23725__$1;
var runtime = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23725__$1,new cljs.core.Keyword(null,"runtime","runtime",-1331573996));
var svc = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"runtime","runtime",-1331573996),runtime], null);
shadow.remote.runtime.api.add_extension(runtime,new cljs.core.Keyword("shadow.cljs.devtools.client.browser","client","shadow.cljs.devtools.client.browser/client",-1461019282),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"on-welcome","on-welcome",1895317125),(function (){
cljs.core.reset_BANG_(shadow.cljs.devtools.client.browser.ws_was_welcome_ref,true);

shadow.cljs.devtools.client.hud.connection_error_clear_BANG_();

shadow.cljs.devtools.client.env.patch_goog_BANG_();

return shadow.cljs.devtools.client.browser.devtools_msg(["#",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"client-id","client-id",-464622140).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(new cljs.core.Keyword(null,"state-ref","state-ref",2127874952).cljs$core$IFn$_invoke$arity$1(runtime))))," ready!"].join(''));
}),new cljs.core.Keyword(null,"on-disconnect","on-disconnect",-809021814),(function (e){
if(cljs.core.truth_(cljs.core.deref(shadow.cljs.devtools.client.browser.ws_was_welcome_ref))){
shadow.cljs.devtools.client.hud.connection_error("The Websocket connection was closed!");

return cljs.core.reset_BANG_(shadow.cljs.devtools.client.browser.ws_was_welcome_ref,false);
} else {
return null;
}
}),new cljs.core.Keyword(null,"on-reconnect","on-reconnect",1239988702),(function (e){
return shadow.cljs.devtools.client.hud.connection_error("Reconnecting ...");
}),new cljs.core.Keyword(null,"ops","ops",1237330063),new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"access-denied","access-denied",959449406),(function (msg){
cljs.core.reset_BANG_(shadow.cljs.devtools.client.browser.ws_was_welcome_ref,false);

return shadow.cljs.devtools.client.hud.connection_error(["Stale Output! Your loaded JS was not produced by the running shadow-cljs instance."," Is the watch for this build running?"].join(''));
}),new cljs.core.Keyword(null,"cljs-asset-update","cljs-asset-update",1224093028),(function (msg){
return shadow.cljs.devtools.client.browser.handle_asset_update(msg);
}),new cljs.core.Keyword(null,"cljs-build-configure","cljs-build-configure",-2089891268),(function (msg){
return null;
}),new cljs.core.Keyword(null,"cljs-build-start","cljs-build-start",-725781241),(function (msg){
shadow.cljs.devtools.client.hud.hud_hide();

shadow.cljs.devtools.client.hud.load_start();

return shadow.cljs.devtools.client.env.run_custom_notify_BANG_(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(msg,new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"build-start","build-start",-959649480)));
}),new cljs.core.Keyword(null,"cljs-build-complete","cljs-build-complete",273626153),(function (msg){
var msg__$1 = shadow.cljs.devtools.client.env.add_warnings_to_info(msg);
shadow.cljs.devtools.client.hud.connection_error_clear_BANG_();

shadow.cljs.devtools.client.hud.hud_warnings(msg__$1);

shadow.cljs.devtools.client.browser.handle_build_complete(runtime,msg__$1);

return shadow.cljs.devtools.client.env.run_custom_notify_BANG_(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(msg__$1,new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"build-complete","build-complete",-501868472)));
}),new cljs.core.Keyword(null,"cljs-build-failure","cljs-build-failure",1718154990),(function (msg){
shadow.cljs.devtools.client.hud.load_end();

shadow.cljs.devtools.client.hud.hud_error(msg);

return shadow.cljs.devtools.client.env.run_custom_notify_BANG_(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(msg,new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"build-failure","build-failure",-2107487466)));
}),new cljs.core.Keyword("shadow.cljs.devtools.client.env","worker-notify","shadow.cljs.devtools.client.env/worker-notify",-1456820670),(function (p__23726){
var map__23727 = p__23726;
var map__23727__$1 = cljs.core.__destructure_map(map__23727);
var event_op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23727__$1,new cljs.core.Keyword(null,"event-op","event-op",200358057));
var client_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23727__$1,new cljs.core.Keyword(null,"client-id","client-id",-464622140));
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"client-disconnect","client-disconnect",640227957),event_op)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(client_id,shadow.cljs.devtools.client.env.worker_client_id)))){
shadow.cljs.devtools.client.hud.connection_error_clear_BANG_();

return shadow.cljs.devtools.client.hud.connection_error("The watch for this build was stopped!");
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"client-connect","client-connect",-1113973888),event_op)){
shadow.cljs.devtools.client.hud.connection_error_clear_BANG_();

return shadow.cljs.devtools.client.hud.connection_error("The watch for this build was restarted. Reload required!");
} else {
return null;
}
}
})], null)], null));

return svc;
}),(function (p__23728){
var map__23729 = p__23728;
var map__23729__$1 = cljs.core.__destructure_map(map__23729);
var svc = map__23729__$1;
var runtime = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23729__$1,new cljs.core.Keyword(null,"runtime","runtime",-1331573996));
return shadow.remote.runtime.api.del_extension(runtime,new cljs.core.Keyword("shadow.cljs.devtools.client.browser","client","shadow.cljs.devtools.client.browser/client",-1461019282));
}));

shadow.cljs.devtools.client.shared.init_runtime_BANG_(shadow.cljs.devtools.client.browser.client_info,shadow.cljs.devtools.client.websocket.start,shadow.cljs.devtools.client.websocket.send,shadow.cljs.devtools.client.websocket.stop);
} else {
}

//# sourceMappingURL=shadow.cljs.devtools.client.browser.js.map
