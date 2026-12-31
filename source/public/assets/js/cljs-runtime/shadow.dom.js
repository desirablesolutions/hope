goog.provide('shadow.dom');
shadow.dom.transition_supported_QMARK_ = true;

/**
 * @interface
 */
shadow.dom.IElement = function(){};

var shadow$dom$IElement$_to_dom$dyn_16211 = (function (this$){
var x__5350__auto__ = (((this$ == null))?null:this$);
var m__5351__auto__ = (shadow.dom._to_dom[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5351__auto__.call(null, this$));
} else {
var m__5349__auto__ = (shadow.dom._to_dom["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5349__auto__.call(null, this$));
} else {
throw cljs.core.missing_protocol("IElement.-to-dom",this$);
}
}
});
shadow.dom._to_dom = (function shadow$dom$_to_dom(this$){
if((((!((this$ == null)))) && ((!((this$.shadow$dom$IElement$_to_dom$arity$1 == null)))))){
return this$.shadow$dom$IElement$_to_dom$arity$1(this$);
} else {
return shadow$dom$IElement$_to_dom$dyn_16211(this$);
}
});


/**
 * @interface
 */
shadow.dom.SVGElement = function(){};

var shadow$dom$SVGElement$_to_svg$dyn_16212 = (function (this$){
var x__5350__auto__ = (((this$ == null))?null:this$);
var m__5351__auto__ = (shadow.dom._to_svg[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5351__auto__.call(null, this$));
} else {
var m__5349__auto__ = (shadow.dom._to_svg["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5349__auto__.call(null, this$));
} else {
throw cljs.core.missing_protocol("SVGElement.-to-svg",this$);
}
}
});
shadow.dom._to_svg = (function shadow$dom$_to_svg(this$){
if((((!((this$ == null)))) && ((!((this$.shadow$dom$SVGElement$_to_svg$arity$1 == null)))))){
return this$.shadow$dom$SVGElement$_to_svg$arity$1(this$);
} else {
return shadow$dom$SVGElement$_to_svg$dyn_16212(this$);
}
});

shadow.dom.lazy_native_coll_seq = (function shadow$dom$lazy_native_coll_seq(coll,idx){
if((idx < coll.length)){
return (new cljs.core.LazySeq(null,(function (){
return cljs.core.cons((coll[idx]),(function (){var G__15029 = coll;
var G__15030 = (idx + (1));
return (shadow.dom.lazy_native_coll_seq.cljs$core$IFn$_invoke$arity$2 ? shadow.dom.lazy_native_coll_seq.cljs$core$IFn$_invoke$arity$2(G__15029,G__15030) : shadow.dom.lazy_native_coll_seq.call(null, G__15029,G__15030));
})());
}),null,null));
} else {
return null;
}
});

/**
* @constructor
 * @implements {cljs.core.IIndexed}
 * @implements {cljs.core.ICounted}
 * @implements {cljs.core.ISeqable}
 * @implements {cljs.core.IDeref}
 * @implements {shadow.dom.IElement}
*/
shadow.dom.NativeColl = (function (coll){
this.coll = coll;
this.cljs$lang$protocol_mask$partition0$ = 8421394;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(shadow.dom.NativeColl.prototype.cljs$core$IDeref$_deref$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
return self__.coll;
}));

(shadow.dom.NativeColl.prototype.cljs$core$IIndexed$_nth$arity$2 = (function (this$,n){
var self__ = this;
var this$__$1 = this;
return (self__.coll[n]);
}));

(shadow.dom.NativeColl.prototype.cljs$core$IIndexed$_nth$arity$3 = (function (this$,n,not_found){
var self__ = this;
var this$__$1 = this;
var or__5002__auto__ = (self__.coll[n]);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return not_found;
}
}));

(shadow.dom.NativeColl.prototype.cljs$core$ICounted$_count$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
return self__.coll.length;
}));

(shadow.dom.NativeColl.prototype.cljs$core$ISeqable$_seq$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
return shadow.dom.lazy_native_coll_seq(self__.coll,(0));
}));

(shadow.dom.NativeColl.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(shadow.dom.NativeColl.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
return self__.coll;
}));

(shadow.dom.NativeColl.getBasis = (function (){
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"coll","coll",-1006698606,null)], null);
}));

(shadow.dom.NativeColl.cljs$lang$type = true);

(shadow.dom.NativeColl.cljs$lang$ctorStr = "shadow.dom/NativeColl");

(shadow.dom.NativeColl.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"shadow.dom/NativeColl");
}));

/**
 * Positional factory function for shadow.dom/NativeColl.
 */
shadow.dom.__GT_NativeColl = (function shadow$dom$__GT_NativeColl(coll){
return (new shadow.dom.NativeColl(coll));
});

shadow.dom.native_coll = (function shadow$dom$native_coll(coll){
return (new shadow.dom.NativeColl(coll));
});
shadow.dom.dom_node = (function shadow$dom$dom_node(el){
if((el == null)){
return null;
} else {
if((((!((el == null))))?((((false) || ((cljs.core.PROTOCOL_SENTINEL === el.shadow$dom$IElement$))))?true:false):false)){
return el.shadow$dom$IElement$_to_dom$arity$1(null, );
} else {
if(typeof el === 'string'){
return document.createTextNode(el);
} else {
if(typeof el === 'number'){
return document.createTextNode(cljs.core.str.cljs$core$IFn$_invoke$arity$1(el));
} else {
return el;

}
}
}
}
});
shadow.dom.query_one = (function shadow$dom$query_one(var_args){
var G__15054 = arguments.length;
switch (G__15054) {
case 1:
return shadow.dom.query_one.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.query_one.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.query_one.cljs$core$IFn$_invoke$arity$1 = (function (sel){
return document.querySelector(sel);
}));

(shadow.dom.query_one.cljs$core$IFn$_invoke$arity$2 = (function (sel,root){
return shadow.dom.dom_node(root).querySelector(sel);
}));

(shadow.dom.query_one.cljs$lang$maxFixedArity = 2);

shadow.dom.query = (function shadow$dom$query(var_args){
var G__15058 = arguments.length;
switch (G__15058) {
case 1:
return shadow.dom.query.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.query.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.query.cljs$core$IFn$_invoke$arity$1 = (function (sel){
return (new shadow.dom.NativeColl(document.querySelectorAll(sel)));
}));

(shadow.dom.query.cljs$core$IFn$_invoke$arity$2 = (function (sel,root){
return (new shadow.dom.NativeColl(shadow.dom.dom_node(root).querySelectorAll(sel)));
}));

(shadow.dom.query.cljs$lang$maxFixedArity = 2);

shadow.dom.by_id = (function shadow$dom$by_id(var_args){
var G__15065 = arguments.length;
switch (G__15065) {
case 2:
return shadow.dom.by_id.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 1:
return shadow.dom.by_id.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.by_id.cljs$core$IFn$_invoke$arity$2 = (function (id,el){
return shadow.dom.dom_node(el).getElementById(id);
}));

(shadow.dom.by_id.cljs$core$IFn$_invoke$arity$1 = (function (id){
return document.getElementById(id);
}));

(shadow.dom.by_id.cljs$lang$maxFixedArity = 2);

shadow.dom.build = shadow.dom.dom_node;
shadow.dom.ev_stop = (function shadow$dom$ev_stop(var_args){
var G__15071 = arguments.length;
switch (G__15071) {
case 1:
return shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 4:
return shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$1 = (function (e){
if(cljs.core.truth_(e.stopPropagation)){
e.stopPropagation();

e.preventDefault();
} else {
(e.cancelBubble = true);

(e.returnValue = false);
}

return e;
}));

(shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$2 = (function (e,el){
shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$1(e);

return el;
}));

(shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$4 = (function (e,el,scope,owner){
shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$1(e);

return el;
}));

(shadow.dom.ev_stop.cljs$lang$maxFixedArity = 4);

/**
 * check wether a parent node (or the document) contains the child
 */
shadow.dom.contains_QMARK_ = (function shadow$dom$contains_QMARK_(var_args){
var G__15078 = arguments.length;
switch (G__15078) {
case 1:
return shadow.dom.contains_QMARK_.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.contains_QMARK_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.contains_QMARK_.cljs$core$IFn$_invoke$arity$1 = (function (el){
return goog.dom.contains(document,shadow.dom.dom_node(el));
}));

(shadow.dom.contains_QMARK_.cljs$core$IFn$_invoke$arity$2 = (function (parent,el){
return goog.dom.contains(shadow.dom.dom_node(parent),shadow.dom.dom_node(el));
}));

(shadow.dom.contains_QMARK_.cljs$lang$maxFixedArity = 2);

shadow.dom.add_class = (function shadow$dom$add_class(el,cls){
return goog.dom.classlist.add(shadow.dom.dom_node(el),cls);
});
shadow.dom.remove_class = (function shadow$dom$remove_class(el,cls){
return goog.dom.classlist.remove(shadow.dom.dom_node(el),cls);
});
shadow.dom.toggle_class = (function shadow$dom$toggle_class(var_args){
var G__15091 = arguments.length;
switch (G__15091) {
case 2:
return shadow.dom.toggle_class.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return shadow.dom.toggle_class.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.toggle_class.cljs$core$IFn$_invoke$arity$2 = (function (el,cls){
return goog.dom.classlist.toggle(shadow.dom.dom_node(el),cls);
}));

(shadow.dom.toggle_class.cljs$core$IFn$_invoke$arity$3 = (function (el,cls,v){
if(cljs.core.truth_(v)){
return shadow.dom.add_class(el,cls);
} else {
return shadow.dom.remove_class(el,cls);
}
}));

(shadow.dom.toggle_class.cljs$lang$maxFixedArity = 3);

shadow.dom.dom_listen = (cljs.core.truth_((function (){var or__5002__auto__ = (!((typeof document !== 'undefined')));
if(or__5002__auto__){
return or__5002__auto__;
} else {
return document.addEventListener;
}
})())?(function shadow$dom$dom_listen_good(el,ev,handler){
return el.addEventListener(ev,handler,false);
}):(function shadow$dom$dom_listen_ie(el,ev,handler){
try{return el.attachEvent(["on",cljs.core.str.cljs$core$IFn$_invoke$arity$1(ev)].join(''),(function (e){
return (handler.cljs$core$IFn$_invoke$arity$2 ? handler.cljs$core$IFn$_invoke$arity$2(e,el) : handler.call(null, e,el));
}));
}catch (e15095){if((e15095 instanceof Object)){
var e = e15095;
return console.log("didnt support attachEvent",el,e);
} else {
throw e15095;

}
}}));
shadow.dom.dom_listen_remove = (cljs.core.truth_((function (){var or__5002__auto__ = (!((typeof document !== 'undefined')));
if(or__5002__auto__){
return or__5002__auto__;
} else {
return document.removeEventListener;
}
})())?(function shadow$dom$dom_listen_remove_good(el,ev,handler){
return el.removeEventListener(ev,handler,false);
}):(function shadow$dom$dom_listen_remove_ie(el,ev,handler){
return el.detachEvent(["on",cljs.core.str.cljs$core$IFn$_invoke$arity$1(ev)].join(''),handler);
}));
shadow.dom.on_query = (function shadow$dom$on_query(root_el,ev,selector,handler){
var seq__15103 = cljs.core.seq(shadow.dom.query.cljs$core$IFn$_invoke$arity$2(selector,root_el));
var chunk__15104 = null;
var count__15105 = (0);
var i__15106 = (0);
while(true){
if((i__15106 < count__15105)){
var el = chunk__15104.cljs$core$IIndexed$_nth$arity$2(null, i__15106);
var handler_16227__$1 = ((function (seq__15103,chunk__15104,count__15105,i__15106,el){
return (function (e){
return (handler.cljs$core$IFn$_invoke$arity$2 ? handler.cljs$core$IFn$_invoke$arity$2(e,el) : handler.call(null, e,el));
});})(seq__15103,chunk__15104,count__15105,i__15106,el))
;
shadow.dom.dom_listen(el,cljs.core.name(ev),handler_16227__$1);


var G__16229 = seq__15103;
var G__16230 = chunk__15104;
var G__16231 = count__15105;
var G__16232 = (i__15106 + (1));
seq__15103 = G__16229;
chunk__15104 = G__16230;
count__15105 = G__16231;
i__15106 = G__16232;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__15103);
if(temp__5804__auto__){
var seq__15103__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__15103__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__15103__$1);
var G__16233 = cljs.core.chunk_rest(seq__15103__$1);
var G__16234 = c__5525__auto__;
var G__16235 = cljs.core.count(c__5525__auto__);
var G__16236 = (0);
seq__15103 = G__16233;
chunk__15104 = G__16234;
count__15105 = G__16235;
i__15106 = G__16236;
continue;
} else {
var el = cljs.core.first(seq__15103__$1);
var handler_16238__$1 = ((function (seq__15103,chunk__15104,count__15105,i__15106,el,seq__15103__$1,temp__5804__auto__){
return (function (e){
return (handler.cljs$core$IFn$_invoke$arity$2 ? handler.cljs$core$IFn$_invoke$arity$2(e,el) : handler.call(null, e,el));
});})(seq__15103,chunk__15104,count__15105,i__15106,el,seq__15103__$1,temp__5804__auto__))
;
shadow.dom.dom_listen(el,cljs.core.name(ev),handler_16238__$1);


var G__16239 = cljs.core.next(seq__15103__$1);
var G__16240 = null;
var G__16241 = (0);
var G__16242 = (0);
seq__15103 = G__16239;
chunk__15104 = G__16240;
count__15105 = G__16241;
i__15106 = G__16242;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.dom.on = (function shadow$dom$on(var_args){
var G__15122 = arguments.length;
switch (G__15122) {
case 3:
return shadow.dom.on.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return shadow.dom.on.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.on.cljs$core$IFn$_invoke$arity$3 = (function (el,ev,handler){
return shadow.dom.on.cljs$core$IFn$_invoke$arity$4(el,ev,handler,false);
}));

(shadow.dom.on.cljs$core$IFn$_invoke$arity$4 = (function (el,ev,handler,capture){
if(cljs.core.vector_QMARK_(ev)){
return shadow.dom.on_query(el,cljs.core.first(ev),cljs.core.second(ev),handler);
} else {
var handler__$1 = (function (e){
return (handler.cljs$core$IFn$_invoke$arity$2 ? handler.cljs$core$IFn$_invoke$arity$2(e,el) : handler.call(null, e,el));
});
return shadow.dom.dom_listen(shadow.dom.dom_node(el),cljs.core.name(ev),handler__$1);
}
}));

(shadow.dom.on.cljs$lang$maxFixedArity = 4);

shadow.dom.remove_event_handler = (function shadow$dom$remove_event_handler(el,ev,handler){
return shadow.dom.dom_listen_remove(shadow.dom.dom_node(el),cljs.core.name(ev),handler);
});
shadow.dom.add_event_listeners = (function shadow$dom$add_event_listeners(el,events){
var seq__15136 = cljs.core.seq(events);
var chunk__15137 = null;
var count__15138 = (0);
var i__15139 = (0);
while(true){
if((i__15139 < count__15138)){
var vec__15150 = chunk__15137.cljs$core$IIndexed$_nth$arity$2(null, i__15139);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15150,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15150,(1),null);
shadow.dom.on.cljs$core$IFn$_invoke$arity$3(el,k,v);


var G__16245 = seq__15136;
var G__16246 = chunk__15137;
var G__16247 = count__15138;
var G__16248 = (i__15139 + (1));
seq__15136 = G__16245;
chunk__15137 = G__16246;
count__15138 = G__16247;
i__15139 = G__16248;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__15136);
if(temp__5804__auto__){
var seq__15136__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__15136__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__15136__$1);
var G__16249 = cljs.core.chunk_rest(seq__15136__$1);
var G__16250 = c__5525__auto__;
var G__16251 = cljs.core.count(c__5525__auto__);
var G__16252 = (0);
seq__15136 = G__16249;
chunk__15137 = G__16250;
count__15138 = G__16251;
i__15139 = G__16252;
continue;
} else {
var vec__15158 = cljs.core.first(seq__15136__$1);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15158,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15158,(1),null);
shadow.dom.on.cljs$core$IFn$_invoke$arity$3(el,k,v);


var G__16253 = cljs.core.next(seq__15136__$1);
var G__16254 = null;
var G__16255 = (0);
var G__16256 = (0);
seq__15136 = G__16253;
chunk__15137 = G__16254;
count__15138 = G__16255;
i__15139 = G__16256;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.dom.set_style = (function shadow$dom$set_style(el,styles){
var dom = shadow.dom.dom_node(el);
var seq__15161 = cljs.core.seq(styles);
var chunk__15162 = null;
var count__15163 = (0);
var i__15164 = (0);
while(true){
if((i__15164 < count__15163)){
var vec__15179 = chunk__15162.cljs$core$IIndexed$_nth$arity$2(null, i__15164);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15179,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15179,(1),null);
goog.style.setStyle(dom,cljs.core.name(k),(((v == null))?"":v));


var G__16259 = seq__15161;
var G__16260 = chunk__15162;
var G__16261 = count__15163;
var G__16262 = (i__15164 + (1));
seq__15161 = G__16259;
chunk__15162 = G__16260;
count__15163 = G__16261;
i__15164 = G__16262;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__15161);
if(temp__5804__auto__){
var seq__15161__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__15161__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__15161__$1);
var G__16263 = cljs.core.chunk_rest(seq__15161__$1);
var G__16264 = c__5525__auto__;
var G__16265 = cljs.core.count(c__5525__auto__);
var G__16266 = (0);
seq__15161 = G__16263;
chunk__15162 = G__16264;
count__15163 = G__16265;
i__15164 = G__16266;
continue;
} else {
var vec__15182 = cljs.core.first(seq__15161__$1);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15182,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15182,(1),null);
goog.style.setStyle(dom,cljs.core.name(k),(((v == null))?"":v));


var G__16267 = cljs.core.next(seq__15161__$1);
var G__16268 = null;
var G__16269 = (0);
var G__16270 = (0);
seq__15161 = G__16267;
chunk__15162 = G__16268;
count__15163 = G__16269;
i__15164 = G__16270;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.dom.set_attr_STAR_ = (function shadow$dom$set_attr_STAR_(el,key,value){
var G__15185_16271 = key;
var G__15185_16272__$1 = (((G__15185_16271 instanceof cljs.core.Keyword))?G__15185_16271.fqn:null);
switch (G__15185_16272__$1) {
case "id":
(el.id = cljs.core.str.cljs$core$IFn$_invoke$arity$1(value));

break;
case "class":
(el.className = cljs.core.str.cljs$core$IFn$_invoke$arity$1(value));

break;
case "for":
(el.htmlFor = value);

break;
case "cellpadding":
el.setAttribute("cellPadding",value);

break;
case "cellspacing":
el.setAttribute("cellSpacing",value);

break;
case "colspan":
el.setAttribute("colSpan",value);

break;
case "frameborder":
el.setAttribute("frameBorder",value);

break;
case "height":
el.setAttribute("height",value);

break;
case "maxlength":
el.setAttribute("maxLength",value);

break;
case "role":
el.setAttribute("role",value);

break;
case "rowspan":
el.setAttribute("rowSpan",value);

break;
case "type":
el.setAttribute("type",value);

break;
case "usemap":
el.setAttribute("useMap",value);

break;
case "valign":
el.setAttribute("vAlign",value);

break;
case "width":
el.setAttribute("width",value);

break;
case "on":
shadow.dom.add_event_listeners(el,value);

break;
case "style":
if((value == null)){
} else {
if(typeof value === 'string'){
el.setAttribute("style",value);
} else {
if(cljs.core.map_QMARK_(value)){
shadow.dom.set_style(el,value);
} else {
goog.style.setStyle(el,value);

}
}
}

break;
default:
var ks_16275 = cljs.core.name(key);
if(cljs.core.truth_((function (){var or__5002__auto__ = goog.string.startsWith(ks_16275,"data-");
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return goog.string.startsWith(ks_16275,"aria-");
}
})())){
el.setAttribute(ks_16275,value);
} else {
(el[ks_16275] = value);
}

}

return el;
});
shadow.dom.set_attrs = (function shadow$dom$set_attrs(el,attrs){
return cljs.core.reduce_kv((function (el__$1,key,value){
shadow.dom.set_attr_STAR_(el__$1,key,value);

return el__$1;
}),shadow.dom.dom_node(el),attrs);
});
shadow.dom.set_attr = (function shadow$dom$set_attr(el,key,value){
return shadow.dom.set_attr_STAR_(shadow.dom.dom_node(el),key,value);
});
shadow.dom.has_class_QMARK_ = (function shadow$dom$has_class_QMARK_(el,cls){
return goog.dom.classlist.contains(shadow.dom.dom_node(el),cls);
});
shadow.dom.merge_class_string = (function shadow$dom$merge_class_string(current,extra_class){
if(cljs.core.seq(current)){
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(current)," ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(extra_class)].join('');
} else {
return extra_class;
}
});
shadow.dom.parse_tag = (function shadow$dom$parse_tag(spec){
var spec__$1 = cljs.core.name(spec);
var fdot = spec__$1.indexOf(".");
var fhash = spec__$1.indexOf("#");
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((-1),fdot)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((-1),fhash)))){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [spec__$1,null,null], null);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((-1),fhash)){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [spec__$1.substring((0),fdot),null,clojure.string.replace(spec__$1.substring((fdot + (1))),/\./," ")], null);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((-1),fdot)){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [spec__$1.substring((0),fhash),spec__$1.substring((fhash + (1))),null], null);
} else {
if((fhash > fdot)){
throw ["cant have id after class?",spec__$1].join('');
} else {
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [spec__$1.substring((0),fhash),spec__$1.substring((fhash + (1)),fdot),clojure.string.replace(spec__$1.substring((fdot + (1))),/\./," ")], null);

}
}
}
}
});
shadow.dom.create_dom_node = (function shadow$dom$create_dom_node(tag_def,p__15215){
var map__15216 = p__15215;
var map__15216__$1 = cljs.core.__destructure_map(map__15216);
var props = map__15216__$1;
var class$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15216__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
var tag_props = ({});
var vec__15217 = shadow.dom.parse_tag(tag_def);
var tag_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15217,(0),null);
var tag_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15217,(1),null);
var tag_classes = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15217,(2),null);
if(cljs.core.truth_(tag_id)){
(tag_props["id"] = tag_id);
} else {
}

if(cljs.core.truth_(tag_classes)){
(tag_props["class"] = shadow.dom.merge_class_string(class$,tag_classes));
} else {
}

var G__15220 = goog.dom.createDom(tag_name,tag_props);
shadow.dom.set_attrs(G__15220,cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(props,new cljs.core.Keyword(null,"class","class",-2030961996)));

return G__15220;
});
shadow.dom.append = (function shadow$dom$append(var_args){
var G__15226 = arguments.length;
switch (G__15226) {
case 1:
return shadow.dom.append.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.append.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.append.cljs$core$IFn$_invoke$arity$1 = (function (node){
if(cljs.core.truth_(node)){
var temp__5804__auto__ = shadow.dom.dom_node(node);
if(cljs.core.truth_(temp__5804__auto__)){
var n = temp__5804__auto__;
document.body.appendChild(n);

return n;
} else {
return null;
}
} else {
return null;
}
}));

(shadow.dom.append.cljs$core$IFn$_invoke$arity$2 = (function (el,node){
if(cljs.core.truth_(node)){
var temp__5804__auto__ = shadow.dom.dom_node(node);
if(cljs.core.truth_(temp__5804__auto__)){
var n = temp__5804__auto__;
shadow.dom.dom_node(el).appendChild(n);

return n;
} else {
return null;
}
} else {
return null;
}
}));

(shadow.dom.append.cljs$lang$maxFixedArity = 2);

shadow.dom.destructure_node = (function shadow$dom$destructure_node(create_fn,p__15236){
var vec__15237 = p__15236;
var seq__15238 = cljs.core.seq(vec__15237);
var first__15239 = cljs.core.first(seq__15238);
var seq__15238__$1 = cljs.core.next(seq__15238);
var nn = first__15239;
var first__15239__$1 = cljs.core.first(seq__15238__$1);
var seq__15238__$2 = cljs.core.next(seq__15238__$1);
var np = first__15239__$1;
var nc = seq__15238__$2;
var node = vec__15237;
if((nn instanceof cljs.core.Keyword)){
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("invalid dom node",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"node","node",581201198),node], null));
}

if((((np == null)) && ((nc == null)))){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(function (){var G__15246 = nn;
var G__15247 = cljs.core.PersistentArrayMap.EMPTY;
return (create_fn.cljs$core$IFn$_invoke$arity$2 ? create_fn.cljs$core$IFn$_invoke$arity$2(G__15246,G__15247) : create_fn.call(null, G__15246,G__15247));
})(),cljs.core.List.EMPTY], null);
} else {
if(cljs.core.map_QMARK_(np)){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(create_fn.cljs$core$IFn$_invoke$arity$2 ? create_fn.cljs$core$IFn$_invoke$arity$2(nn,np) : create_fn.call(null, nn,np)),nc], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(function (){var G__15249 = nn;
var G__15250 = cljs.core.PersistentArrayMap.EMPTY;
return (create_fn.cljs$core$IFn$_invoke$arity$2 ? create_fn.cljs$core$IFn$_invoke$arity$2(G__15249,G__15250) : create_fn.call(null, G__15249,G__15250));
})(),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(nc,np)], null);

}
}
});
shadow.dom.make_dom_node = (function shadow$dom$make_dom_node(structure){
var vec__15267 = shadow.dom.destructure_node(shadow.dom.create_dom_node,structure);
var node = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15267,(0),null);
var node_children = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15267,(1),null);
var seq__15270_16305 = cljs.core.seq(node_children);
var chunk__15271_16306 = null;
var count__15272_16307 = (0);
var i__15273_16308 = (0);
while(true){
if((i__15273_16308 < count__15272_16307)){
var child_struct_16309 = chunk__15271_16306.cljs$core$IIndexed$_nth$arity$2(null, i__15273_16308);
var children_16310 = shadow.dom.dom_node(child_struct_16309);
if(cljs.core.seq_QMARK_(children_16310)){
var seq__15315_16312 = cljs.core.seq(cljs.core.map.cljs$core$IFn$_invoke$arity$2(shadow.dom.dom_node,children_16310));
var chunk__15317_16313 = null;
var count__15318_16314 = (0);
var i__15319_16315 = (0);
while(true){
if((i__15319_16315 < count__15318_16314)){
var child_16316 = chunk__15317_16313.cljs$core$IIndexed$_nth$arity$2(null, i__15319_16315);
if(cljs.core.truth_(child_16316)){
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,child_16316);


var G__16318 = seq__15315_16312;
var G__16319 = chunk__15317_16313;
var G__16320 = count__15318_16314;
var G__16321 = (i__15319_16315 + (1));
seq__15315_16312 = G__16318;
chunk__15317_16313 = G__16319;
count__15318_16314 = G__16320;
i__15319_16315 = G__16321;
continue;
} else {
var G__16322 = seq__15315_16312;
var G__16323 = chunk__15317_16313;
var G__16324 = count__15318_16314;
var G__16325 = (i__15319_16315 + (1));
seq__15315_16312 = G__16322;
chunk__15317_16313 = G__16323;
count__15318_16314 = G__16324;
i__15319_16315 = G__16325;
continue;
}
} else {
var temp__5804__auto___16326 = cljs.core.seq(seq__15315_16312);
if(temp__5804__auto___16326){
var seq__15315_16327__$1 = temp__5804__auto___16326;
if(cljs.core.chunked_seq_QMARK_(seq__15315_16327__$1)){
var c__5525__auto___16328 = cljs.core.chunk_first(seq__15315_16327__$1);
var G__16329 = cljs.core.chunk_rest(seq__15315_16327__$1);
var G__16330 = c__5525__auto___16328;
var G__16331 = cljs.core.count(c__5525__auto___16328);
var G__16332 = (0);
seq__15315_16312 = G__16329;
chunk__15317_16313 = G__16330;
count__15318_16314 = G__16331;
i__15319_16315 = G__16332;
continue;
} else {
var child_16333 = cljs.core.first(seq__15315_16327__$1);
if(cljs.core.truth_(child_16333)){
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,child_16333);


var G__16334 = cljs.core.next(seq__15315_16327__$1);
var G__16335 = null;
var G__16336 = (0);
var G__16337 = (0);
seq__15315_16312 = G__16334;
chunk__15317_16313 = G__16335;
count__15318_16314 = G__16336;
i__15319_16315 = G__16337;
continue;
} else {
var G__16338 = cljs.core.next(seq__15315_16327__$1);
var G__16339 = null;
var G__16340 = (0);
var G__16341 = (0);
seq__15315_16312 = G__16338;
chunk__15317_16313 = G__16339;
count__15318_16314 = G__16340;
i__15319_16315 = G__16341;
continue;
}
}
} else {
}
}
break;
}
} else {
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,children_16310);
}


var G__16342 = seq__15270_16305;
var G__16343 = chunk__15271_16306;
var G__16344 = count__15272_16307;
var G__16345 = (i__15273_16308 + (1));
seq__15270_16305 = G__16342;
chunk__15271_16306 = G__16343;
count__15272_16307 = G__16344;
i__15273_16308 = G__16345;
continue;
} else {
var temp__5804__auto___16347 = cljs.core.seq(seq__15270_16305);
if(temp__5804__auto___16347){
var seq__15270_16348__$1 = temp__5804__auto___16347;
if(cljs.core.chunked_seq_QMARK_(seq__15270_16348__$1)){
var c__5525__auto___16349 = cljs.core.chunk_first(seq__15270_16348__$1);
var G__16352 = cljs.core.chunk_rest(seq__15270_16348__$1);
var G__16353 = c__5525__auto___16349;
var G__16354 = cljs.core.count(c__5525__auto___16349);
var G__16355 = (0);
seq__15270_16305 = G__16352;
chunk__15271_16306 = G__16353;
count__15272_16307 = G__16354;
i__15273_16308 = G__16355;
continue;
} else {
var child_struct_16358 = cljs.core.first(seq__15270_16348__$1);
var children_16359 = shadow.dom.dom_node(child_struct_16358);
if(cljs.core.seq_QMARK_(children_16359)){
var seq__15353_16360 = cljs.core.seq(cljs.core.map.cljs$core$IFn$_invoke$arity$2(shadow.dom.dom_node,children_16359));
var chunk__15355_16361 = null;
var count__15356_16362 = (0);
var i__15357_16363 = (0);
while(true){
if((i__15357_16363 < count__15356_16362)){
var child_16369 = chunk__15355_16361.cljs$core$IIndexed$_nth$arity$2(null, i__15357_16363);
if(cljs.core.truth_(child_16369)){
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,child_16369);


var G__16370 = seq__15353_16360;
var G__16371 = chunk__15355_16361;
var G__16372 = count__15356_16362;
var G__16373 = (i__15357_16363 + (1));
seq__15353_16360 = G__16370;
chunk__15355_16361 = G__16371;
count__15356_16362 = G__16372;
i__15357_16363 = G__16373;
continue;
} else {
var G__16374 = seq__15353_16360;
var G__16375 = chunk__15355_16361;
var G__16376 = count__15356_16362;
var G__16377 = (i__15357_16363 + (1));
seq__15353_16360 = G__16374;
chunk__15355_16361 = G__16375;
count__15356_16362 = G__16376;
i__15357_16363 = G__16377;
continue;
}
} else {
var temp__5804__auto___16378__$1 = cljs.core.seq(seq__15353_16360);
if(temp__5804__auto___16378__$1){
var seq__15353_16379__$1 = temp__5804__auto___16378__$1;
if(cljs.core.chunked_seq_QMARK_(seq__15353_16379__$1)){
var c__5525__auto___16380 = cljs.core.chunk_first(seq__15353_16379__$1);
var G__16381 = cljs.core.chunk_rest(seq__15353_16379__$1);
var G__16382 = c__5525__auto___16380;
var G__16383 = cljs.core.count(c__5525__auto___16380);
var G__16384 = (0);
seq__15353_16360 = G__16381;
chunk__15355_16361 = G__16382;
count__15356_16362 = G__16383;
i__15357_16363 = G__16384;
continue;
} else {
var child_16385 = cljs.core.first(seq__15353_16379__$1);
if(cljs.core.truth_(child_16385)){
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,child_16385);


var G__16386 = cljs.core.next(seq__15353_16379__$1);
var G__16387 = null;
var G__16388 = (0);
var G__16389 = (0);
seq__15353_16360 = G__16386;
chunk__15355_16361 = G__16387;
count__15356_16362 = G__16388;
i__15357_16363 = G__16389;
continue;
} else {
var G__16390 = cljs.core.next(seq__15353_16379__$1);
var G__16391 = null;
var G__16392 = (0);
var G__16393 = (0);
seq__15353_16360 = G__16390;
chunk__15355_16361 = G__16391;
count__15356_16362 = G__16392;
i__15357_16363 = G__16393;
continue;
}
}
} else {
}
}
break;
}
} else {
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,children_16359);
}


var G__16394 = cljs.core.next(seq__15270_16348__$1);
var G__16395 = null;
var G__16396 = (0);
var G__16397 = (0);
seq__15270_16305 = G__16394;
chunk__15271_16306 = G__16395;
count__15272_16307 = G__16396;
i__15273_16308 = G__16397;
continue;
}
} else {
}
}
break;
}

return node;
});
(cljs.core.Keyword.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.Keyword.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return shadow.dom.make_dom_node(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [this$__$1], null));
}));

(cljs.core.PersistentVector.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.PersistentVector.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return shadow.dom.make_dom_node(this$__$1);
}));

(cljs.core.LazySeq.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.LazySeq.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return cljs.core.map.cljs$core$IFn$_invoke$arity$2(shadow.dom._to_dom,this$__$1);
}));
if(cljs.core.truth_(((typeof HTMLElement) != 'undefined'))){
(HTMLElement.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(HTMLElement.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return this$__$1;
}));
} else {
}
if(cljs.core.truth_(((typeof DocumentFragment) != 'undefined'))){
(DocumentFragment.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(DocumentFragment.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return this$__$1;
}));
} else {
}
/**
 * clear node children
 */
shadow.dom.reset = (function shadow$dom$reset(node){
return goog.dom.removeChildren(shadow.dom.dom_node(node));
});
shadow.dom.remove = (function shadow$dom$remove(node){
if((((!((node == null))))?(((((node.cljs$lang$protocol_mask$partition0$ & (8388608))) || ((cljs.core.PROTOCOL_SENTINEL === node.cljs$core$ISeqable$))))?true:false):false)){
var seq__15385 = cljs.core.seq(node);
var chunk__15386 = null;
var count__15387 = (0);
var i__15388 = (0);
while(true){
if((i__15388 < count__15387)){
var n = chunk__15386.cljs$core$IIndexed$_nth$arity$2(null, i__15388);
(shadow.dom.remove.cljs$core$IFn$_invoke$arity$1 ? shadow.dom.remove.cljs$core$IFn$_invoke$arity$1(n) : shadow.dom.remove.call(null, n));


var G__16402 = seq__15385;
var G__16403 = chunk__15386;
var G__16404 = count__15387;
var G__16405 = (i__15388 + (1));
seq__15385 = G__16402;
chunk__15386 = G__16403;
count__15387 = G__16404;
i__15388 = G__16405;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__15385);
if(temp__5804__auto__){
var seq__15385__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__15385__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__15385__$1);
var G__16406 = cljs.core.chunk_rest(seq__15385__$1);
var G__16407 = c__5525__auto__;
var G__16408 = cljs.core.count(c__5525__auto__);
var G__16409 = (0);
seq__15385 = G__16406;
chunk__15386 = G__16407;
count__15387 = G__16408;
i__15388 = G__16409;
continue;
} else {
var n = cljs.core.first(seq__15385__$1);
(shadow.dom.remove.cljs$core$IFn$_invoke$arity$1 ? shadow.dom.remove.cljs$core$IFn$_invoke$arity$1(n) : shadow.dom.remove.call(null, n));


var G__16410 = cljs.core.next(seq__15385__$1);
var G__16411 = null;
var G__16412 = (0);
var G__16413 = (0);
seq__15385 = G__16410;
chunk__15386 = G__16411;
count__15387 = G__16412;
i__15388 = G__16413;
continue;
}
} else {
return null;
}
}
break;
}
} else {
return goog.dom.removeNode(node);
}
});
shadow.dom.replace_node = (function shadow$dom$replace_node(old,new$){
return goog.dom.replaceNode(shadow.dom.dom_node(new$),shadow.dom.dom_node(old));
});
shadow.dom.text = (function shadow$dom$text(var_args){
var G__15414 = arguments.length;
switch (G__15414) {
case 2:
return shadow.dom.text.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 1:
return shadow.dom.text.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.text.cljs$core$IFn$_invoke$arity$2 = (function (el,new_text){
return (shadow.dom.dom_node(el).innerText = new_text);
}));

(shadow.dom.text.cljs$core$IFn$_invoke$arity$1 = (function (el){
return shadow.dom.dom_node(el).innerText;
}));

(shadow.dom.text.cljs$lang$maxFixedArity = 2);

shadow.dom.check = (function shadow$dom$check(var_args){
var G__15432 = arguments.length;
switch (G__15432) {
case 1:
return shadow.dom.check.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.check.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.check.cljs$core$IFn$_invoke$arity$1 = (function (el){
return shadow.dom.check.cljs$core$IFn$_invoke$arity$2(el,true);
}));

(shadow.dom.check.cljs$core$IFn$_invoke$arity$2 = (function (el,checked){
return (shadow.dom.dom_node(el).checked = checked);
}));

(shadow.dom.check.cljs$lang$maxFixedArity = 2);

shadow.dom.checked_QMARK_ = (function shadow$dom$checked_QMARK_(el){
return shadow.dom.dom_node(el).checked;
});
shadow.dom.form_elements = (function shadow$dom$form_elements(el){
return (new shadow.dom.NativeColl(shadow.dom.dom_node(el).elements));
});
shadow.dom.children = (function shadow$dom$children(el){
return (new shadow.dom.NativeColl(shadow.dom.dom_node(el).children));
});
shadow.dom.child_nodes = (function shadow$dom$child_nodes(el){
return (new shadow.dom.NativeColl(shadow.dom.dom_node(el).childNodes));
});
shadow.dom.attr = (function shadow$dom$attr(var_args){
var G__15450 = arguments.length;
switch (G__15450) {
case 2:
return shadow.dom.attr.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return shadow.dom.attr.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.attr.cljs$core$IFn$_invoke$arity$2 = (function (el,key){
return shadow.dom.dom_node(el).getAttribute(cljs.core.name(key));
}));

(shadow.dom.attr.cljs$core$IFn$_invoke$arity$3 = (function (el,key,default$){
var or__5002__auto__ = shadow.dom.dom_node(el).getAttribute(cljs.core.name(key));
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return default$;
}
}));

(shadow.dom.attr.cljs$lang$maxFixedArity = 3);

shadow.dom.del_attr = (function shadow$dom$del_attr(el,key){
return shadow.dom.dom_node(el).removeAttribute(cljs.core.name(key));
});
shadow.dom.data = (function shadow$dom$data(el,key){
return shadow.dom.dom_node(el).getAttribute(["data-",cljs.core.name(key)].join(''));
});
shadow.dom.set_data = (function shadow$dom$set_data(el,key,value){
return shadow.dom.dom_node(el).setAttribute(["data-",cljs.core.name(key)].join(''),cljs.core.str.cljs$core$IFn$_invoke$arity$1(value));
});
shadow.dom.set_html = (function shadow$dom$set_html(node,text){
return (shadow.dom.dom_node(node).innerHTML = text);
});
shadow.dom.get_html = (function shadow$dom$get_html(node){
return shadow.dom.dom_node(node).innerHTML;
});
shadow.dom.fragment = (function shadow$dom$fragment(var_args){
var args__5732__auto__ = [];
var len__5726__auto___16422 = arguments.length;
var i__5727__auto___16423 = (0);
while(true){
if((i__5727__auto___16423 < len__5726__auto___16422)){
args__5732__auto__.push((arguments[i__5727__auto___16423]));

var G__16424 = (i__5727__auto___16423 + (1));
i__5727__auto___16423 = G__16424;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return shadow.dom.fragment.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(shadow.dom.fragment.cljs$core$IFn$_invoke$arity$variadic = (function (nodes){
var fragment = document.createDocumentFragment();
var seq__15489_16425 = cljs.core.seq(nodes);
var chunk__15490_16426 = null;
var count__15491_16427 = (0);
var i__15492_16428 = (0);
while(true){
if((i__15492_16428 < count__15491_16427)){
var node_16430 = chunk__15490_16426.cljs$core$IIndexed$_nth$arity$2(null, i__15492_16428);
fragment.appendChild(shadow.dom._to_dom(node_16430));


var G__16432 = seq__15489_16425;
var G__16433 = chunk__15490_16426;
var G__16434 = count__15491_16427;
var G__16435 = (i__15492_16428 + (1));
seq__15489_16425 = G__16432;
chunk__15490_16426 = G__16433;
count__15491_16427 = G__16434;
i__15492_16428 = G__16435;
continue;
} else {
var temp__5804__auto___16436 = cljs.core.seq(seq__15489_16425);
if(temp__5804__auto___16436){
var seq__15489_16437__$1 = temp__5804__auto___16436;
if(cljs.core.chunked_seq_QMARK_(seq__15489_16437__$1)){
var c__5525__auto___16439 = cljs.core.chunk_first(seq__15489_16437__$1);
var G__16440 = cljs.core.chunk_rest(seq__15489_16437__$1);
var G__16441 = c__5525__auto___16439;
var G__16442 = cljs.core.count(c__5525__auto___16439);
var G__16443 = (0);
seq__15489_16425 = G__16440;
chunk__15490_16426 = G__16441;
count__15491_16427 = G__16442;
i__15492_16428 = G__16443;
continue;
} else {
var node_16444 = cljs.core.first(seq__15489_16437__$1);
fragment.appendChild(shadow.dom._to_dom(node_16444));


var G__16445 = cljs.core.next(seq__15489_16437__$1);
var G__16446 = null;
var G__16447 = (0);
var G__16448 = (0);
seq__15489_16425 = G__16445;
chunk__15490_16426 = G__16446;
count__15491_16427 = G__16447;
i__15492_16428 = G__16448;
continue;
}
} else {
}
}
break;
}

return (new shadow.dom.NativeColl(fragment));
}));

(shadow.dom.fragment.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(shadow.dom.fragment.cljs$lang$applyTo = (function (seq15472){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq15472));
}));

/**
 * given a html string, eval all <script> tags and return the html without the scripts
 * don't do this for everything, only content you trust.
 */
shadow.dom.eval_scripts = (function shadow$dom$eval_scripts(s){
var scripts = cljs.core.re_seq(/<script[^>]*?>(.+?)<\/script>/,s);
var seq__15501_16451 = cljs.core.seq(scripts);
var chunk__15502_16452 = null;
var count__15503_16453 = (0);
var i__15504_16454 = (0);
while(true){
if((i__15504_16454 < count__15503_16453)){
var vec__15517_16455 = chunk__15502_16452.cljs$core$IIndexed$_nth$arity$2(null, i__15504_16454);
var script_tag_16456 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15517_16455,(0),null);
var script_body_16457 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15517_16455,(1),null);
eval(script_body_16457);


var G__16459 = seq__15501_16451;
var G__16460 = chunk__15502_16452;
var G__16461 = count__15503_16453;
var G__16462 = (i__15504_16454 + (1));
seq__15501_16451 = G__16459;
chunk__15502_16452 = G__16460;
count__15503_16453 = G__16461;
i__15504_16454 = G__16462;
continue;
} else {
var temp__5804__auto___16464 = cljs.core.seq(seq__15501_16451);
if(temp__5804__auto___16464){
var seq__15501_16465__$1 = temp__5804__auto___16464;
if(cljs.core.chunked_seq_QMARK_(seq__15501_16465__$1)){
var c__5525__auto___16466 = cljs.core.chunk_first(seq__15501_16465__$1);
var G__16467 = cljs.core.chunk_rest(seq__15501_16465__$1);
var G__16468 = c__5525__auto___16466;
var G__16469 = cljs.core.count(c__5525__auto___16466);
var G__16470 = (0);
seq__15501_16451 = G__16467;
chunk__15502_16452 = G__16468;
count__15503_16453 = G__16469;
i__15504_16454 = G__16470;
continue;
} else {
var vec__15524_16472 = cljs.core.first(seq__15501_16465__$1);
var script_tag_16473 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15524_16472,(0),null);
var script_body_16474 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15524_16472,(1),null);
eval(script_body_16474);


var G__16475 = cljs.core.next(seq__15501_16465__$1);
var G__16476 = null;
var G__16477 = (0);
var G__16478 = (0);
seq__15501_16451 = G__16475;
chunk__15502_16452 = G__16476;
count__15503_16453 = G__16477;
i__15504_16454 = G__16478;
continue;
}
} else {
}
}
break;
}

return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (s__$1,p__15546){
var vec__15547 = p__15546;
var script_tag = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15547,(0),null);
var script_body = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15547,(1),null);
return clojure.string.replace(s__$1,script_tag,"");
}),s,scripts);
});
shadow.dom.str__GT_fragment = (function shadow$dom$str__GT_fragment(s){
var el = document.createElement("div");
(el.innerHTML = s);

return (new shadow.dom.NativeColl(goog.dom.childrenToNode_(document,el)));
});
shadow.dom.node_name = (function shadow$dom$node_name(el){
return shadow.dom.dom_node(el).nodeName;
});
shadow.dom.ancestor_by_class = (function shadow$dom$ancestor_by_class(el,cls){
return goog.dom.getAncestorByClass(shadow.dom.dom_node(el),cls);
});
shadow.dom.ancestor_by_tag = (function shadow$dom$ancestor_by_tag(var_args){
var G__15573 = arguments.length;
switch (G__15573) {
case 2:
return shadow.dom.ancestor_by_tag.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return shadow.dom.ancestor_by_tag.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.ancestor_by_tag.cljs$core$IFn$_invoke$arity$2 = (function (el,tag){
return goog.dom.getAncestorByTagNameAndClass(shadow.dom.dom_node(el),cljs.core.name(tag));
}));

(shadow.dom.ancestor_by_tag.cljs$core$IFn$_invoke$arity$3 = (function (el,tag,cls){
return goog.dom.getAncestorByTagNameAndClass(shadow.dom.dom_node(el),cljs.core.name(tag),cljs.core.name(cls));
}));

(shadow.dom.ancestor_by_tag.cljs$lang$maxFixedArity = 3);

shadow.dom.get_value = (function shadow$dom$get_value(dom){
return goog.dom.forms.getValue(shadow.dom.dom_node(dom));
});
shadow.dom.set_value = (function shadow$dom$set_value(dom,value){
return goog.dom.forms.setValue(shadow.dom.dom_node(dom),value);
});
shadow.dom.px = (function shadow$dom$px(value){
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1((value | (0))),"px"].join('');
});
shadow.dom.pct = (function shadow$dom$pct(value){
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(value),"%"].join('');
});
shadow.dom.remove_style_STAR_ = (function shadow$dom$remove_style_STAR_(el,style){
return el.style.removeProperty(cljs.core.name(style));
});
shadow.dom.remove_style = (function shadow$dom$remove_style(el,style){
var el__$1 = shadow.dom.dom_node(el);
return shadow.dom.remove_style_STAR_(el__$1,style);
});
shadow.dom.remove_styles = (function shadow$dom$remove_styles(el,style_keys){
var el__$1 = shadow.dom.dom_node(el);
var seq__15650 = cljs.core.seq(style_keys);
var chunk__15651 = null;
var count__15652 = (0);
var i__15653 = (0);
while(true){
if((i__15653 < count__15652)){
var it = chunk__15651.cljs$core$IIndexed$_nth$arity$2(null, i__15653);
shadow.dom.remove_style_STAR_(el__$1,it);


var G__16490 = seq__15650;
var G__16491 = chunk__15651;
var G__16492 = count__15652;
var G__16493 = (i__15653 + (1));
seq__15650 = G__16490;
chunk__15651 = G__16491;
count__15652 = G__16492;
i__15653 = G__16493;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__15650);
if(temp__5804__auto__){
var seq__15650__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__15650__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__15650__$1);
var G__16494 = cljs.core.chunk_rest(seq__15650__$1);
var G__16495 = c__5525__auto__;
var G__16496 = cljs.core.count(c__5525__auto__);
var G__16497 = (0);
seq__15650 = G__16494;
chunk__15651 = G__16495;
count__15652 = G__16496;
i__15653 = G__16497;
continue;
} else {
var it = cljs.core.first(seq__15650__$1);
shadow.dom.remove_style_STAR_(el__$1,it);


var G__16498 = cljs.core.next(seq__15650__$1);
var G__16499 = null;
var G__16500 = (0);
var G__16501 = (0);
seq__15650 = G__16498;
chunk__15651 = G__16499;
count__15652 = G__16500;
i__15653 = G__16501;
continue;
}
} else {
return null;
}
}
break;
}
});

/**
* @constructor
 * @implements {cljs.core.IRecord}
 * @implements {cljs.core.IKVReduce}
 * @implements {cljs.core.IEquiv}
 * @implements {cljs.core.IHash}
 * @implements {cljs.core.ICollection}
 * @implements {cljs.core.ICounted}
 * @implements {cljs.core.ISeqable}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.ICloneable}
 * @implements {cljs.core.IPrintWithWriter}
 * @implements {cljs.core.IIterable}
 * @implements {cljs.core.IWithMeta}
 * @implements {cljs.core.IAssociative}
 * @implements {cljs.core.IMap}
 * @implements {cljs.core.ILookup}
*/
shadow.dom.Coordinate = (function (x,y,__meta,__extmap,__hash){
this.x = x;
this.y = y;
this.__meta = __meta;
this.__extmap = __extmap;
this.__hash = __hash;
this.cljs$lang$protocol_mask$partition0$ = 2230716170;
this.cljs$lang$protocol_mask$partition1$ = 139264;
});
(shadow.dom.Coordinate.prototype.cljs$core$ILookup$_lookup$arity$2 = (function (this__5300__auto__,k__5301__auto__){
var self__ = this;
var this__5300__auto____$1 = this;
return this__5300__auto____$1.cljs$core$ILookup$_lookup$arity$3(null, k__5301__auto__,null);
}));

(shadow.dom.Coordinate.prototype.cljs$core$ILookup$_lookup$arity$3 = (function (this__5302__auto__,k15658,else__5303__auto__){
var self__ = this;
var this__5302__auto____$1 = this;
var G__15669 = k15658;
var G__15669__$1 = (((G__15669 instanceof cljs.core.Keyword))?G__15669.fqn:null);
switch (G__15669__$1) {
case "x":
return self__.x;

break;
case "y":
return self__.y;

break;
default:
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k15658,else__5303__auto__);

}
}));

(shadow.dom.Coordinate.prototype.cljs$core$IKVReduce$_kv_reduce$arity$3 = (function (this__5320__auto__,f__5321__auto__,init__5322__auto__){
var self__ = this;
var this__5320__auto____$1 = this;
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (ret__5323__auto__,p__15672){
var vec__15673 = p__15672;
var k__5324__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15673,(0),null);
var v__5325__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15673,(1),null);
return (f__5321__auto__.cljs$core$IFn$_invoke$arity$3 ? f__5321__auto__.cljs$core$IFn$_invoke$arity$3(ret__5323__auto__,k__5324__auto__,v__5325__auto__) : f__5321__auto__.call(null, ret__5323__auto__,k__5324__auto__,v__5325__auto__));
}),init__5322__auto__,this__5320__auto____$1);
}));

(shadow.dom.Coordinate.prototype.cljs$core$IPrintWithWriter$_pr_writer$arity$3 = (function (this__5315__auto__,writer__5316__auto__,opts__5317__auto__){
var self__ = this;
var this__5315__auto____$1 = this;
var pr_pair__5318__auto__ = (function (keyval__5319__auto__){
return cljs.core.pr_sequential_writer(writer__5316__auto__,cljs.core.pr_writer,""," ","",opts__5317__auto__,keyval__5319__auto__);
});
return cljs.core.pr_sequential_writer(writer__5316__auto__,pr_pair__5318__auto__,"#shadow.dom.Coordinate{",", ","}",opts__5317__auto__,cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"x","x",2099068185),self__.x],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"y","y",-1757859776),self__.y],null))], null),self__.__extmap));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IIterable$_iterator$arity$1 = (function (G__15657){
var self__ = this;
var G__15657__$1 = this;
return (new cljs.core.RecordIter((0),G__15657__$1,2,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"x","x",2099068185),new cljs.core.Keyword(null,"y","y",-1757859776)], null),(cljs.core.truth_(self__.__extmap)?cljs.core._iterator(self__.__extmap):cljs.core.nil_iter())));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IMeta$_meta$arity$1 = (function (this__5298__auto__){
var self__ = this;
var this__5298__auto____$1 = this;
return self__.__meta;
}));

(shadow.dom.Coordinate.prototype.cljs$core$ICloneable$_clone$arity$1 = (function (this__5295__auto__){
var self__ = this;
var this__5295__auto____$1 = this;
return (new shadow.dom.Coordinate(self__.x,self__.y,self__.__meta,self__.__extmap,self__.__hash));
}));

(shadow.dom.Coordinate.prototype.cljs$core$ICounted$_count$arity$1 = (function (this__5304__auto__){
var self__ = this;
var this__5304__auto____$1 = this;
return (2 + cljs.core.count(self__.__extmap));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IHash$_hash$arity$1 = (function (this__5296__auto__){
var self__ = this;
var this__5296__auto____$1 = this;
var h__5111__auto__ = self__.__hash;
if((!((h__5111__auto__ == null)))){
return h__5111__auto__;
} else {
var h__5111__auto____$1 = (function (coll__5297__auto__){
return (145542109 ^ cljs.core.hash_unordered_coll(coll__5297__auto__));
})(this__5296__auto____$1);
(self__.__hash = h__5111__auto____$1);

return h__5111__auto____$1;
}
}));

(shadow.dom.Coordinate.prototype.cljs$core$IEquiv$_equiv$arity$2 = (function (this15659,other15660){
var self__ = this;
var this15659__$1 = this;
return (((!((other15660 == null)))) && ((((this15659__$1.constructor === other15660.constructor)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this15659__$1.x,other15660.x)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this15659__$1.y,other15660.y)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this15659__$1.__extmap,other15660.__extmap)))))))));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IMap$_dissoc$arity$2 = (function (this__5310__auto__,k__5311__auto__){
var self__ = this;
var this__5310__auto____$1 = this;
if(cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"y","y",-1757859776),null,new cljs.core.Keyword(null,"x","x",2099068185),null], null), null),k__5311__auto__)){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core._with_meta(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,this__5310__auto____$1),self__.__meta),k__5311__auto__);
} else {
return (new shadow.dom.Coordinate(self__.x,self__.y,self__.__meta,cljs.core.not_empty(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(self__.__extmap,k__5311__auto__)),null));
}
}));

(shadow.dom.Coordinate.prototype.cljs$core$IAssociative$_contains_key_QMARK_$arity$2 = (function (this__5307__auto__,k15658){
var self__ = this;
var this__5307__auto____$1 = this;
var G__15695 = k15658;
var G__15695__$1 = (((G__15695 instanceof cljs.core.Keyword))?G__15695.fqn:null);
switch (G__15695__$1) {
case "x":
case "y":
return true;

break;
default:
return cljs.core.contains_QMARK_(self__.__extmap,k15658);

}
}));

(shadow.dom.Coordinate.prototype.cljs$core$IAssociative$_assoc$arity$3 = (function (this__5308__auto__,k__5309__auto__,G__15657){
var self__ = this;
var this__5308__auto____$1 = this;
var pred__15710 = cljs.core.keyword_identical_QMARK_;
var expr__15711 = k__5309__auto__;
if(cljs.core.truth_((pred__15710.cljs$core$IFn$_invoke$arity$2 ? pred__15710.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"x","x",2099068185),expr__15711) : pred__15710.call(null, new cljs.core.Keyword(null,"x","x",2099068185),expr__15711)))){
return (new shadow.dom.Coordinate(G__15657,self__.y,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__15710.cljs$core$IFn$_invoke$arity$2 ? pred__15710.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"y","y",-1757859776),expr__15711) : pred__15710.call(null, new cljs.core.Keyword(null,"y","y",-1757859776),expr__15711)))){
return (new shadow.dom.Coordinate(self__.x,G__15657,self__.__meta,self__.__extmap,null));
} else {
return (new shadow.dom.Coordinate(self__.x,self__.y,self__.__meta,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k__5309__auto__,G__15657),null));
}
}
}));

(shadow.dom.Coordinate.prototype.cljs$core$ISeqable$_seq$arity$1 = (function (this__5313__auto__){
var self__ = this;
var this__5313__auto____$1 = this;
return cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.MapEntry(new cljs.core.Keyword(null,"x","x",2099068185),self__.x,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"y","y",-1757859776),self__.y,null))], null),self__.__extmap));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (this__5299__auto__,G__15657){
var self__ = this;
var this__5299__auto____$1 = this;
return (new shadow.dom.Coordinate(self__.x,self__.y,G__15657,self__.__extmap,self__.__hash));
}));

(shadow.dom.Coordinate.prototype.cljs$core$ICollection$_conj$arity$2 = (function (this__5305__auto__,entry__5306__auto__){
var self__ = this;
var this__5305__auto____$1 = this;
if(cljs.core.vector_QMARK_(entry__5306__auto__)){
return this__5305__auto____$1.cljs$core$IAssociative$_assoc$arity$3(null, cljs.core._nth(entry__5306__auto__,(0)),cljs.core._nth(entry__5306__auto__,(1)));
} else {
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(cljs.core._conj,this__5305__auto____$1,entry__5306__auto__);
}
}));

(shadow.dom.Coordinate.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"x","x",-555367584,null),new cljs.core.Symbol(null,"y","y",-117328249,null)], null);
}));

(shadow.dom.Coordinate.cljs$lang$type = true);

(shadow.dom.Coordinate.cljs$lang$ctorPrSeq = (function (this__5346__auto__){
return (new cljs.core.List(null,"shadow.dom/Coordinate",null,(1),null));
}));

(shadow.dom.Coordinate.cljs$lang$ctorPrWriter = (function (this__5346__auto__,writer__5347__auto__){
return cljs.core._write(writer__5347__auto__,"shadow.dom/Coordinate");
}));

/**
 * Positional factory function for shadow.dom/Coordinate.
 */
shadow.dom.__GT_Coordinate = (function shadow$dom$__GT_Coordinate(x,y){
return (new shadow.dom.Coordinate(x,y,null,null,null));
});

/**
 * Factory function for shadow.dom/Coordinate, taking a map of keywords to field values.
 */
shadow.dom.map__GT_Coordinate = (function shadow$dom$map__GT_Coordinate(G__15662){
var extmap__5342__auto__ = (function (){var G__15875 = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$variadic(G__15662,new cljs.core.Keyword(null,"x","x",2099068185),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"y","y",-1757859776)], 0));
if(cljs.core.record_QMARK_(G__15662)){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,G__15875);
} else {
return G__15875;
}
})();
return (new shadow.dom.Coordinate(new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(G__15662),new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(G__15662),null,cljs.core.not_empty(extmap__5342__auto__),null));
});

shadow.dom.get_position = (function shadow$dom$get_position(el){
var pos = goog.style.getPosition(shadow.dom.dom_node(el));
return shadow.dom.__GT_Coordinate(pos.x,pos.y);
});
shadow.dom.get_client_position = (function shadow$dom$get_client_position(el){
var pos = goog.style.getClientPosition(shadow.dom.dom_node(el));
return shadow.dom.__GT_Coordinate(pos.x,pos.y);
});
shadow.dom.get_page_offset = (function shadow$dom$get_page_offset(el){
var pos = goog.style.getPageOffset(shadow.dom.dom_node(el));
return shadow.dom.__GT_Coordinate(pos.x,pos.y);
});

/**
* @constructor
 * @implements {cljs.core.IRecord}
 * @implements {cljs.core.IKVReduce}
 * @implements {cljs.core.IEquiv}
 * @implements {cljs.core.IHash}
 * @implements {cljs.core.ICollection}
 * @implements {cljs.core.ICounted}
 * @implements {cljs.core.ISeqable}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.ICloneable}
 * @implements {cljs.core.IPrintWithWriter}
 * @implements {cljs.core.IIterable}
 * @implements {cljs.core.IWithMeta}
 * @implements {cljs.core.IAssociative}
 * @implements {cljs.core.IMap}
 * @implements {cljs.core.ILookup}
*/
shadow.dom.Size = (function (w,h,__meta,__extmap,__hash){
this.w = w;
this.h = h;
this.__meta = __meta;
this.__extmap = __extmap;
this.__hash = __hash;
this.cljs$lang$protocol_mask$partition0$ = 2230716170;
this.cljs$lang$protocol_mask$partition1$ = 139264;
});
(shadow.dom.Size.prototype.cljs$core$ILookup$_lookup$arity$2 = (function (this__5300__auto__,k__5301__auto__){
var self__ = this;
var this__5300__auto____$1 = this;
return this__5300__auto____$1.cljs$core$ILookup$_lookup$arity$3(null, k__5301__auto__,null);
}));

(shadow.dom.Size.prototype.cljs$core$ILookup$_lookup$arity$3 = (function (this__5302__auto__,k15895,else__5303__auto__){
var self__ = this;
var this__5302__auto____$1 = this;
var G__15938 = k15895;
var G__15938__$1 = (((G__15938 instanceof cljs.core.Keyword))?G__15938.fqn:null);
switch (G__15938__$1) {
case "w":
return self__.w;

break;
case "h":
return self__.h;

break;
default:
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k15895,else__5303__auto__);

}
}));

(shadow.dom.Size.prototype.cljs$core$IKVReduce$_kv_reduce$arity$3 = (function (this__5320__auto__,f__5321__auto__,init__5322__auto__){
var self__ = this;
var this__5320__auto____$1 = this;
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (ret__5323__auto__,p__15958){
var vec__15961 = p__15958;
var k__5324__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15961,(0),null);
var v__5325__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15961,(1),null);
return (f__5321__auto__.cljs$core$IFn$_invoke$arity$3 ? f__5321__auto__.cljs$core$IFn$_invoke$arity$3(ret__5323__auto__,k__5324__auto__,v__5325__auto__) : f__5321__auto__.call(null, ret__5323__auto__,k__5324__auto__,v__5325__auto__));
}),init__5322__auto__,this__5320__auto____$1);
}));

(shadow.dom.Size.prototype.cljs$core$IPrintWithWriter$_pr_writer$arity$3 = (function (this__5315__auto__,writer__5316__auto__,opts__5317__auto__){
var self__ = this;
var this__5315__auto____$1 = this;
var pr_pair__5318__auto__ = (function (keyval__5319__auto__){
return cljs.core.pr_sequential_writer(writer__5316__auto__,cljs.core.pr_writer,""," ","",opts__5317__auto__,keyval__5319__auto__);
});
return cljs.core.pr_sequential_writer(writer__5316__auto__,pr_pair__5318__auto__,"#shadow.dom.Size{",", ","}",opts__5317__auto__,cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"w","w",354169001),self__.w],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"h","h",1109658740),self__.h],null))], null),self__.__extmap));
}));

(shadow.dom.Size.prototype.cljs$core$IIterable$_iterator$arity$1 = (function (G__15894){
var self__ = this;
var G__15894__$1 = this;
return (new cljs.core.RecordIter((0),G__15894__$1,2,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"w","w",354169001),new cljs.core.Keyword(null,"h","h",1109658740)], null),(cljs.core.truth_(self__.__extmap)?cljs.core._iterator(self__.__extmap):cljs.core.nil_iter())));
}));

(shadow.dom.Size.prototype.cljs$core$IMeta$_meta$arity$1 = (function (this__5298__auto__){
var self__ = this;
var this__5298__auto____$1 = this;
return self__.__meta;
}));

(shadow.dom.Size.prototype.cljs$core$ICloneable$_clone$arity$1 = (function (this__5295__auto__){
var self__ = this;
var this__5295__auto____$1 = this;
return (new shadow.dom.Size(self__.w,self__.h,self__.__meta,self__.__extmap,self__.__hash));
}));

(shadow.dom.Size.prototype.cljs$core$ICounted$_count$arity$1 = (function (this__5304__auto__){
var self__ = this;
var this__5304__auto____$1 = this;
return (2 + cljs.core.count(self__.__extmap));
}));

(shadow.dom.Size.prototype.cljs$core$IHash$_hash$arity$1 = (function (this__5296__auto__){
var self__ = this;
var this__5296__auto____$1 = this;
var h__5111__auto__ = self__.__hash;
if((!((h__5111__auto__ == null)))){
return h__5111__auto__;
} else {
var h__5111__auto____$1 = (function (coll__5297__auto__){
return (-1228019642 ^ cljs.core.hash_unordered_coll(coll__5297__auto__));
})(this__5296__auto____$1);
(self__.__hash = h__5111__auto____$1);

return h__5111__auto____$1;
}
}));

(shadow.dom.Size.prototype.cljs$core$IEquiv$_equiv$arity$2 = (function (this15896,other15897){
var self__ = this;
var this15896__$1 = this;
return (((!((other15897 == null)))) && ((((this15896__$1.constructor === other15897.constructor)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this15896__$1.w,other15897.w)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this15896__$1.h,other15897.h)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this15896__$1.__extmap,other15897.__extmap)))))))));
}));

(shadow.dom.Size.prototype.cljs$core$IMap$_dissoc$arity$2 = (function (this__5310__auto__,k__5311__auto__){
var self__ = this;
var this__5310__auto____$1 = this;
if(cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"w","w",354169001),null,new cljs.core.Keyword(null,"h","h",1109658740),null], null), null),k__5311__auto__)){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core._with_meta(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,this__5310__auto____$1),self__.__meta),k__5311__auto__);
} else {
return (new shadow.dom.Size(self__.w,self__.h,self__.__meta,cljs.core.not_empty(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(self__.__extmap,k__5311__auto__)),null));
}
}));

(shadow.dom.Size.prototype.cljs$core$IAssociative$_contains_key_QMARK_$arity$2 = (function (this__5307__auto__,k15895){
var self__ = this;
var this__5307__auto____$1 = this;
var G__16030 = k15895;
var G__16030__$1 = (((G__16030 instanceof cljs.core.Keyword))?G__16030.fqn:null);
switch (G__16030__$1) {
case "w":
case "h":
return true;

break;
default:
return cljs.core.contains_QMARK_(self__.__extmap,k15895);

}
}));

(shadow.dom.Size.prototype.cljs$core$IAssociative$_assoc$arity$3 = (function (this__5308__auto__,k__5309__auto__,G__15894){
var self__ = this;
var this__5308__auto____$1 = this;
var pred__16032 = cljs.core.keyword_identical_QMARK_;
var expr__16033 = k__5309__auto__;
if(cljs.core.truth_((pred__16032.cljs$core$IFn$_invoke$arity$2 ? pred__16032.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"w","w",354169001),expr__16033) : pred__16032.call(null, new cljs.core.Keyword(null,"w","w",354169001),expr__16033)))){
return (new shadow.dom.Size(G__15894,self__.h,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__16032.cljs$core$IFn$_invoke$arity$2 ? pred__16032.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"h","h",1109658740),expr__16033) : pred__16032.call(null, new cljs.core.Keyword(null,"h","h",1109658740),expr__16033)))){
return (new shadow.dom.Size(self__.w,G__15894,self__.__meta,self__.__extmap,null));
} else {
return (new shadow.dom.Size(self__.w,self__.h,self__.__meta,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k__5309__auto__,G__15894),null));
}
}
}));

(shadow.dom.Size.prototype.cljs$core$ISeqable$_seq$arity$1 = (function (this__5313__auto__){
var self__ = this;
var this__5313__auto____$1 = this;
return cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.MapEntry(new cljs.core.Keyword(null,"w","w",354169001),self__.w,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"h","h",1109658740),self__.h,null))], null),self__.__extmap));
}));

(shadow.dom.Size.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (this__5299__auto__,G__15894){
var self__ = this;
var this__5299__auto____$1 = this;
return (new shadow.dom.Size(self__.w,self__.h,G__15894,self__.__extmap,self__.__hash));
}));

(shadow.dom.Size.prototype.cljs$core$ICollection$_conj$arity$2 = (function (this__5305__auto__,entry__5306__auto__){
var self__ = this;
var this__5305__auto____$1 = this;
if(cljs.core.vector_QMARK_(entry__5306__auto__)){
return this__5305__auto____$1.cljs$core$IAssociative$_assoc$arity$3(null, cljs.core._nth(entry__5306__auto__,(0)),cljs.core._nth(entry__5306__auto__,(1)));
} else {
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(cljs.core._conj,this__5305__auto____$1,entry__5306__auto__);
}
}));

(shadow.dom.Size.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"w","w",1994700528,null),new cljs.core.Symbol(null,"h","h",-1544777029,null)], null);
}));

(shadow.dom.Size.cljs$lang$type = true);

(shadow.dom.Size.cljs$lang$ctorPrSeq = (function (this__5346__auto__){
return (new cljs.core.List(null,"shadow.dom/Size",null,(1),null));
}));

(shadow.dom.Size.cljs$lang$ctorPrWriter = (function (this__5346__auto__,writer__5347__auto__){
return cljs.core._write(writer__5347__auto__,"shadow.dom/Size");
}));

/**
 * Positional factory function for shadow.dom/Size.
 */
shadow.dom.__GT_Size = (function shadow$dom$__GT_Size(w,h){
return (new shadow.dom.Size(w,h,null,null,null));
});

/**
 * Factory function for shadow.dom/Size, taking a map of keywords to field values.
 */
shadow.dom.map__GT_Size = (function shadow$dom$map__GT_Size(G__15903){
var extmap__5342__auto__ = (function (){var G__16050 = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$variadic(G__15903,new cljs.core.Keyword(null,"w","w",354169001),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"h","h",1109658740)], 0));
if(cljs.core.record_QMARK_(G__15903)){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,G__16050);
} else {
return G__16050;
}
})();
return (new shadow.dom.Size(new cljs.core.Keyword(null,"w","w",354169001).cljs$core$IFn$_invoke$arity$1(G__15903),new cljs.core.Keyword(null,"h","h",1109658740).cljs$core$IFn$_invoke$arity$1(G__15903),null,cljs.core.not_empty(extmap__5342__auto__),null));
});

shadow.dom.size__GT_clj = (function shadow$dom$size__GT_clj(size){
return (new shadow.dom.Size(size.width,size.height,null,null,null));
});
shadow.dom.get_size = (function shadow$dom$get_size(el){
return shadow.dom.size__GT_clj(goog.style.getSize(shadow.dom.dom_node(el)));
});
shadow.dom.get_height = (function shadow$dom$get_height(el){
return shadow.dom.get_size(el).h;
});
shadow.dom.get_viewport_size = (function shadow$dom$get_viewport_size(){
return shadow.dom.size__GT_clj(goog.dom.getViewportSize());
});
shadow.dom.first_child = (function shadow$dom$first_child(el){
return (shadow.dom.dom_node(el).children[(0)]);
});
shadow.dom.select_option_values = (function shadow$dom$select_option_values(el){
var native$ = shadow.dom.dom_node(el);
var opts = (native$["options"]);
var a__5590__auto__ = opts;
var l__5591__auto__ = a__5590__auto__.length;
var i = (0);
var ret = cljs.core.PersistentVector.EMPTY;
while(true){
if((i < l__5591__auto__)){
var G__16537 = (i + (1));
var G__16538 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(ret,(opts[i]["value"]));
i = G__16537;
ret = G__16538;
continue;
} else {
return ret;
}
break;
}
});
shadow.dom.build_url = (function shadow$dom$build_url(path,query_params){
if(cljs.core.empty_QMARK_(query_params)){
return path;
} else {
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(path),"?",clojure.string.join.cljs$core$IFn$_invoke$arity$2("&",cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p__16062){
var vec__16063 = p__16062;
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16063,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16063,(1),null);
return [cljs.core.name(k),"=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(encodeURIComponent(cljs.core.str.cljs$core$IFn$_invoke$arity$1(v)))].join('');
}),query_params))].join('');
}
});
shadow.dom.redirect = (function shadow$dom$redirect(var_args){
var G__16067 = arguments.length;
switch (G__16067) {
case 1:
return shadow.dom.redirect.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.redirect.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.redirect.cljs$core$IFn$_invoke$arity$1 = (function (path){
return shadow.dom.redirect.cljs$core$IFn$_invoke$arity$2(path,cljs.core.PersistentArrayMap.EMPTY);
}));

(shadow.dom.redirect.cljs$core$IFn$_invoke$arity$2 = (function (path,query_params){
return (document["location"]["href"] = shadow.dom.build_url(path,query_params));
}));

(shadow.dom.redirect.cljs$lang$maxFixedArity = 2);

shadow.dom.reload_BANG_ = (function shadow$dom$reload_BANG_(){
return (document.location.href = document.location.href);
});
shadow.dom.tag_name = (function shadow$dom$tag_name(el){
var dom = shadow.dom.dom_node(el);
return dom.tagName;
});
shadow.dom.insert_after = (function shadow$dom$insert_after(ref,new$){
var new_node = shadow.dom.dom_node(new$);
goog.dom.insertSiblingAfter(new_node,shadow.dom.dom_node(ref));

return new_node;
});
shadow.dom.insert_before = (function shadow$dom$insert_before(ref,new$){
var new_node = shadow.dom.dom_node(new$);
goog.dom.insertSiblingBefore(new_node,shadow.dom.dom_node(ref));

return new_node;
});
shadow.dom.insert_first = (function shadow$dom$insert_first(ref,new$){
var temp__5802__auto__ = shadow.dom.dom_node(ref).firstChild;
if(cljs.core.truth_(temp__5802__auto__)){
var child = temp__5802__auto__;
return shadow.dom.insert_before(child,new$);
} else {
return shadow.dom.append.cljs$core$IFn$_invoke$arity$2(ref,new$);
}
});
shadow.dom.index_of = (function shadow$dom$index_of(el){
var el__$1 = shadow.dom.dom_node(el);
var i = (0);
while(true){
var ps = el__$1.previousSibling;
if((ps == null)){
return i;
} else {
var G__16542 = ps;
var G__16543 = (i + (1));
el__$1 = G__16542;
i = G__16543;
continue;
}
break;
}
});
shadow.dom.get_parent = (function shadow$dom$get_parent(el){
return goog.dom.getParentElement(shadow.dom.dom_node(el));
});
shadow.dom.parents = (function shadow$dom$parents(el){
var parent = shadow.dom.get_parent(el);
if(cljs.core.truth_(parent)){
return cljs.core.cons(parent,(new cljs.core.LazySeq(null,(function (){
return (shadow.dom.parents.cljs$core$IFn$_invoke$arity$1 ? shadow.dom.parents.cljs$core$IFn$_invoke$arity$1(parent) : shadow.dom.parents.call(null, parent));
}),null,null)));
} else {
return null;
}
});
shadow.dom.matches = (function shadow$dom$matches(el,sel){
return shadow.dom.dom_node(el).matches(sel);
});
shadow.dom.get_next_sibling = (function shadow$dom$get_next_sibling(el){
return goog.dom.getNextElementSibling(shadow.dom.dom_node(el));
});
shadow.dom.get_previous_sibling = (function shadow$dom$get_previous_sibling(el){
return goog.dom.getPreviousElementSibling(shadow.dom.dom_node(el));
});
shadow.dom.xmlns = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 2, ["svg","http://www.w3.org/2000/svg","xlink","http://www.w3.org/1999/xlink"], null));
shadow.dom.create_svg_node = (function shadow$dom$create_svg_node(tag_def,props){
var vec__16101 = shadow.dom.parse_tag(tag_def);
var tag_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16101,(0),null);
var tag_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16101,(1),null);
var tag_classes = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16101,(2),null);
var el = document.createElementNS("http://www.w3.org/2000/svg",tag_name);
if(cljs.core.truth_(tag_id)){
el.setAttribute("id",tag_id);
} else {
}

if(cljs.core.truth_(tag_classes)){
el.setAttribute("class",shadow.dom.merge_class_string(new cljs.core.Keyword(null,"class","class",-2030961996).cljs$core$IFn$_invoke$arity$1(props),tag_classes));
} else {
}

var seq__16104_16544 = cljs.core.seq(props);
var chunk__16105_16545 = null;
var count__16106_16546 = (0);
var i__16107_16547 = (0);
while(true){
if((i__16107_16547 < count__16106_16546)){
var vec__16121_16548 = chunk__16105_16545.cljs$core$IIndexed$_nth$arity$2(null, i__16107_16547);
var k_16549 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16121_16548,(0),null);
var v_16550 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16121_16548,(1),null);
el.setAttributeNS((function (){var temp__5804__auto__ = cljs.core.namespace(k_16549);
if(cljs.core.truth_(temp__5804__auto__)){
var ns = temp__5804__auto__;
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(shadow.dom.xmlns),ns);
} else {
return null;
}
})(),cljs.core.name(k_16549),v_16550);


var G__16551 = seq__16104_16544;
var G__16552 = chunk__16105_16545;
var G__16553 = count__16106_16546;
var G__16554 = (i__16107_16547 + (1));
seq__16104_16544 = G__16551;
chunk__16105_16545 = G__16552;
count__16106_16546 = G__16553;
i__16107_16547 = G__16554;
continue;
} else {
var temp__5804__auto___16555 = cljs.core.seq(seq__16104_16544);
if(temp__5804__auto___16555){
var seq__16104_16556__$1 = temp__5804__auto___16555;
if(cljs.core.chunked_seq_QMARK_(seq__16104_16556__$1)){
var c__5525__auto___16557 = cljs.core.chunk_first(seq__16104_16556__$1);
var G__16558 = cljs.core.chunk_rest(seq__16104_16556__$1);
var G__16559 = c__5525__auto___16557;
var G__16560 = cljs.core.count(c__5525__auto___16557);
var G__16561 = (0);
seq__16104_16544 = G__16558;
chunk__16105_16545 = G__16559;
count__16106_16546 = G__16560;
i__16107_16547 = G__16561;
continue;
} else {
var vec__16126_16562 = cljs.core.first(seq__16104_16556__$1);
var k_16563 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16126_16562,(0),null);
var v_16564 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16126_16562,(1),null);
el.setAttributeNS((function (){var temp__5804__auto____$1 = cljs.core.namespace(k_16563);
if(cljs.core.truth_(temp__5804__auto____$1)){
var ns = temp__5804__auto____$1;
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(shadow.dom.xmlns),ns);
} else {
return null;
}
})(),cljs.core.name(k_16563),v_16564);


var G__16565 = cljs.core.next(seq__16104_16556__$1);
var G__16566 = null;
var G__16567 = (0);
var G__16568 = (0);
seq__16104_16544 = G__16565;
chunk__16105_16545 = G__16566;
count__16106_16546 = G__16567;
i__16107_16547 = G__16568;
continue;
}
} else {
}
}
break;
}

return el;
});
shadow.dom.svg_node = (function shadow$dom$svg_node(el){
if((el == null)){
return null;
} else {
if((((!((el == null))))?((((false) || ((cljs.core.PROTOCOL_SENTINEL === el.shadow$dom$SVGElement$))))?true:false):false)){
return el.shadow$dom$SVGElement$_to_svg$arity$1(null, );
} else {
return el;

}
}
});
shadow.dom.make_svg_node = (function shadow$dom$make_svg_node(structure){
var vec__16134 = shadow.dom.destructure_node(shadow.dom.create_svg_node,structure);
var node = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16134,(0),null);
var node_children = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16134,(1),null);
var seq__16138_16570 = cljs.core.seq(node_children);
var chunk__16140_16571 = null;
var count__16141_16572 = (0);
var i__16142_16573 = (0);
while(true){
if((i__16142_16573 < count__16141_16572)){
var child_struct_16575 = chunk__16140_16571.cljs$core$IIndexed$_nth$arity$2(null, i__16142_16573);
if((!((child_struct_16575 == null)))){
if(typeof child_struct_16575 === 'string'){
var text_16576 = (node["textContent"]);
(node["textContent"] = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(text_16576),child_struct_16575].join(''));
} else {
var children_16578 = shadow.dom.svg_node(child_struct_16575);
if(cljs.core.seq_QMARK_(children_16578)){
var seq__16178_16579 = cljs.core.seq(children_16578);
var chunk__16180_16580 = null;
var count__16181_16581 = (0);
var i__16182_16582 = (0);
while(true){
if((i__16182_16582 < count__16181_16581)){
var child_16583 = chunk__16180_16580.cljs$core$IIndexed$_nth$arity$2(null, i__16182_16582);
if(cljs.core.truth_(child_16583)){
node.appendChild(child_16583);


var G__16584 = seq__16178_16579;
var G__16585 = chunk__16180_16580;
var G__16586 = count__16181_16581;
var G__16587 = (i__16182_16582 + (1));
seq__16178_16579 = G__16584;
chunk__16180_16580 = G__16585;
count__16181_16581 = G__16586;
i__16182_16582 = G__16587;
continue;
} else {
var G__16588 = seq__16178_16579;
var G__16589 = chunk__16180_16580;
var G__16590 = count__16181_16581;
var G__16591 = (i__16182_16582 + (1));
seq__16178_16579 = G__16588;
chunk__16180_16580 = G__16589;
count__16181_16581 = G__16590;
i__16182_16582 = G__16591;
continue;
}
} else {
var temp__5804__auto___16593 = cljs.core.seq(seq__16178_16579);
if(temp__5804__auto___16593){
var seq__16178_16594__$1 = temp__5804__auto___16593;
if(cljs.core.chunked_seq_QMARK_(seq__16178_16594__$1)){
var c__5525__auto___16595 = cljs.core.chunk_first(seq__16178_16594__$1);
var G__16596 = cljs.core.chunk_rest(seq__16178_16594__$1);
var G__16597 = c__5525__auto___16595;
var G__16598 = cljs.core.count(c__5525__auto___16595);
var G__16599 = (0);
seq__16178_16579 = G__16596;
chunk__16180_16580 = G__16597;
count__16181_16581 = G__16598;
i__16182_16582 = G__16599;
continue;
} else {
var child_16600 = cljs.core.first(seq__16178_16594__$1);
if(cljs.core.truth_(child_16600)){
node.appendChild(child_16600);


var G__16601 = cljs.core.next(seq__16178_16594__$1);
var G__16602 = null;
var G__16603 = (0);
var G__16604 = (0);
seq__16178_16579 = G__16601;
chunk__16180_16580 = G__16602;
count__16181_16581 = G__16603;
i__16182_16582 = G__16604;
continue;
} else {
var G__16605 = cljs.core.next(seq__16178_16594__$1);
var G__16606 = null;
var G__16607 = (0);
var G__16608 = (0);
seq__16178_16579 = G__16605;
chunk__16180_16580 = G__16606;
count__16181_16581 = G__16607;
i__16182_16582 = G__16608;
continue;
}
}
} else {
}
}
break;
}
} else {
node.appendChild(children_16578);
}
}


var G__16609 = seq__16138_16570;
var G__16610 = chunk__16140_16571;
var G__16611 = count__16141_16572;
var G__16612 = (i__16142_16573 + (1));
seq__16138_16570 = G__16609;
chunk__16140_16571 = G__16610;
count__16141_16572 = G__16611;
i__16142_16573 = G__16612;
continue;
} else {
var G__16613 = seq__16138_16570;
var G__16614 = chunk__16140_16571;
var G__16615 = count__16141_16572;
var G__16616 = (i__16142_16573 + (1));
seq__16138_16570 = G__16613;
chunk__16140_16571 = G__16614;
count__16141_16572 = G__16615;
i__16142_16573 = G__16616;
continue;
}
} else {
var temp__5804__auto___16617 = cljs.core.seq(seq__16138_16570);
if(temp__5804__auto___16617){
var seq__16138_16618__$1 = temp__5804__auto___16617;
if(cljs.core.chunked_seq_QMARK_(seq__16138_16618__$1)){
var c__5525__auto___16619 = cljs.core.chunk_first(seq__16138_16618__$1);
var G__16620 = cljs.core.chunk_rest(seq__16138_16618__$1);
var G__16621 = c__5525__auto___16619;
var G__16622 = cljs.core.count(c__5525__auto___16619);
var G__16623 = (0);
seq__16138_16570 = G__16620;
chunk__16140_16571 = G__16621;
count__16141_16572 = G__16622;
i__16142_16573 = G__16623;
continue;
} else {
var child_struct_16624 = cljs.core.first(seq__16138_16618__$1);
if((!((child_struct_16624 == null)))){
if(typeof child_struct_16624 === 'string'){
var text_16625 = (node["textContent"]);
(node["textContent"] = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(text_16625),child_struct_16624].join(''));
} else {
var children_16627 = shadow.dom.svg_node(child_struct_16624);
if(cljs.core.seq_QMARK_(children_16627)){
var seq__16193_16628 = cljs.core.seq(children_16627);
var chunk__16195_16629 = null;
var count__16196_16630 = (0);
var i__16197_16631 = (0);
while(true){
if((i__16197_16631 < count__16196_16630)){
var child_16635 = chunk__16195_16629.cljs$core$IIndexed$_nth$arity$2(null, i__16197_16631);
if(cljs.core.truth_(child_16635)){
node.appendChild(child_16635);


var G__16638 = seq__16193_16628;
var G__16639 = chunk__16195_16629;
var G__16640 = count__16196_16630;
var G__16641 = (i__16197_16631 + (1));
seq__16193_16628 = G__16638;
chunk__16195_16629 = G__16639;
count__16196_16630 = G__16640;
i__16197_16631 = G__16641;
continue;
} else {
var G__16642 = seq__16193_16628;
var G__16643 = chunk__16195_16629;
var G__16644 = count__16196_16630;
var G__16645 = (i__16197_16631 + (1));
seq__16193_16628 = G__16642;
chunk__16195_16629 = G__16643;
count__16196_16630 = G__16644;
i__16197_16631 = G__16645;
continue;
}
} else {
var temp__5804__auto___16646__$1 = cljs.core.seq(seq__16193_16628);
if(temp__5804__auto___16646__$1){
var seq__16193_16647__$1 = temp__5804__auto___16646__$1;
if(cljs.core.chunked_seq_QMARK_(seq__16193_16647__$1)){
var c__5525__auto___16648 = cljs.core.chunk_first(seq__16193_16647__$1);
var G__16649 = cljs.core.chunk_rest(seq__16193_16647__$1);
var G__16650 = c__5525__auto___16648;
var G__16651 = cljs.core.count(c__5525__auto___16648);
var G__16652 = (0);
seq__16193_16628 = G__16649;
chunk__16195_16629 = G__16650;
count__16196_16630 = G__16651;
i__16197_16631 = G__16652;
continue;
} else {
var child_16653 = cljs.core.first(seq__16193_16647__$1);
if(cljs.core.truth_(child_16653)){
node.appendChild(child_16653);


var G__16654 = cljs.core.next(seq__16193_16647__$1);
var G__16655 = null;
var G__16656 = (0);
var G__16657 = (0);
seq__16193_16628 = G__16654;
chunk__16195_16629 = G__16655;
count__16196_16630 = G__16656;
i__16197_16631 = G__16657;
continue;
} else {
var G__16658 = cljs.core.next(seq__16193_16647__$1);
var G__16659 = null;
var G__16660 = (0);
var G__16661 = (0);
seq__16193_16628 = G__16658;
chunk__16195_16629 = G__16659;
count__16196_16630 = G__16660;
i__16197_16631 = G__16661;
continue;
}
}
} else {
}
}
break;
}
} else {
node.appendChild(children_16627);
}
}


var G__16662 = cljs.core.next(seq__16138_16618__$1);
var G__16663 = null;
var G__16664 = (0);
var G__16665 = (0);
seq__16138_16570 = G__16662;
chunk__16140_16571 = G__16663;
count__16141_16572 = G__16664;
i__16142_16573 = G__16665;
continue;
} else {
var G__16666 = cljs.core.next(seq__16138_16618__$1);
var G__16667 = null;
var G__16668 = (0);
var G__16669 = (0);
seq__16138_16570 = G__16666;
chunk__16140_16571 = G__16667;
count__16141_16572 = G__16668;
i__16142_16573 = G__16669;
continue;
}
}
} else {
}
}
break;
}

return node;
});
(shadow.dom.SVGElement["string"] = true);

(shadow.dom._to_svg["string"] = (function (this$){
if((this$ instanceof cljs.core.Keyword)){
return shadow.dom.make_svg_node(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [this$], null));
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("strings cannot be in svgs",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"this","this",-611633625),this$], null));
}
}));

(cljs.core.PersistentVector.prototype.shadow$dom$SVGElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.PersistentVector.prototype.shadow$dom$SVGElement$_to_svg$arity$1 = (function (this$){
var this$__$1 = this;
return shadow.dom.make_svg_node(this$__$1);
}));

(cljs.core.LazySeq.prototype.shadow$dom$SVGElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.LazySeq.prototype.shadow$dom$SVGElement$_to_svg$arity$1 = (function (this$){
var this$__$1 = this;
return cljs.core.map.cljs$core$IFn$_invoke$arity$2(shadow.dom._to_svg,this$__$1);
}));

(shadow.dom.SVGElement["null"] = true);

(shadow.dom._to_svg["null"] = (function (_){
return null;
}));
shadow.dom.svg = (function shadow$dom$svg(var_args){
var args__5732__auto__ = [];
var len__5726__auto___16678 = arguments.length;
var i__5727__auto___16679 = (0);
while(true){
if((i__5727__auto___16679 < len__5726__auto___16678)){
args__5732__auto__.push((arguments[i__5727__auto___16679]));

var G__16680 = (i__5727__auto___16679 + (1));
i__5727__auto___16679 = G__16680;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((1) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((1)),(0),null)):null);
return shadow.dom.svg.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5733__auto__);
});

(shadow.dom.svg.cljs$core$IFn$_invoke$arity$variadic = (function (attrs,children){
return shadow.dom._to_svg(cljs.core.vec(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"svg","svg",856789142),attrs], null),children)));
}));

(shadow.dom.svg.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(shadow.dom.svg.cljs$lang$applyTo = (function (seq16209){
var G__16210 = cljs.core.first(seq16209);
var seq16209__$1 = cljs.core.next(seq16209);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__16210,seq16209__$1);
}));


//# sourceMappingURL=shadow.dom.js.map
