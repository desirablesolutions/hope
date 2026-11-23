goog.provide('uix.compiler.aot');
var module$node_modules$react$index=shadow.js.require("module$node_modules$react$index", {});
uix.compiler.aot.hiccup_QMARK_ = (function uix$compiler$aot$hiccup_QMARK_(el){
if(cljs.core.vector_QMARK_(el)){
var tag = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(el,(0),null);
return (((tag instanceof cljs.core.Keyword)) || ((((tag instanceof cljs.core.Symbol)) || (((cljs.core.fn_QMARK_(tag)) || ((tag instanceof cljs.core.MultiFn)))))));
} else {
return null;
}
});
uix.compiler.aot.validate_children = (function uix$compiler$aot$validate_children(children){
var v__7313__auto___14025 = children;
if(cljs.core.seq(v__7313__auto___14025)){
var x__7314__auto___14026 = cljs.core.first(v__7313__auto___14025);
var xs__7315__auto___14027 = cljs.core.next(v__7313__auto___14025);
while(true){
var child_14028 = x__7314__auto___14026;
if(cljs.core.truth_(uix.compiler.aot.hiccup_QMARK_(child_14028))){
throw (new Error(["Hiccup is not valid as UIx child (found: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(child_14028),").\n","If you meant to render UIx element, use `$` macro, i.e. ($ ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(child_14028),")\n","If you meant to render Reagent element, wrap it with r/as-element, i.e. (r/as-element ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(child_14028),")"].join('')));
} else {
if(cljs.core.sequential_QMARK_(child_14028)){
(uix.compiler.aot.validate_children.cljs$core$IFn$_invoke$arity$1 ? uix.compiler.aot.validate_children.cljs$core$IFn$_invoke$arity$1(child_14028) : uix.compiler.aot.validate_children.call(null, child_14028));
} else {
}
}

if(cljs.core.seq(xs__7315__auto___14027)){
var G__14029 = cljs.core.first(xs__7315__auto___14027);
var G__14030 = cljs.core.next(xs__7315__auto___14027);
x__7314__auto___14026 = G__14029;
xs__7315__auto___14027 = G__14030;
continue;
} else {
}
break;
}
} else {
}

return true;
});
uix.compiler.aot._GT_el = (function uix$compiler$aot$_GT_el(tag,attrs_children,children){
var args = [tag].concat(attrs_children);
if(goog.DEBUG){
uix.compiler.aot.validate_children(args);
} else {
}

return uix.compiler.alpha.create_element(args,children);
});
uix.compiler.aot.create_uix_input = (function uix$compiler$aot$create_uix_input(tag,attrs_children,children){
if(uix.compiler.input.should_use_reagent_input_QMARK_()){
var props = (attrs_children[(0)]);
var children__$1 = [(attrs_children[(1)])].concat(children);
return uix.compiler.alpha.create_element([uix.compiler.input.reagent_input,({"props": props, "tag": tag})],children__$1);
} else {
return uix.compiler.aot._GT_el(tag,attrs_children,children);
}
});
uix.compiler.aot.fragment = module$node_modules$react$index.Fragment;

//# sourceMappingURL=uix.compiler.aot.js.map
