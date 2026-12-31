goog.provide('cljs.core.async');
goog.scope(function(){
  cljs.core.async.goog$module$goog$array = goog.module.get('goog.array');
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async17753 = (function (f,blockable,meta17754){
this.f = f;
this.blockable = blockable;
this.meta17754 = meta17754;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async17753.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_17755,meta17754__$1){
var self__ = this;
var _17755__$1 = this;
return (new cljs.core.async.t_cljs$core$async17753(self__.f,self__.blockable,meta17754__$1));
}));

(cljs.core.async.t_cljs$core$async17753.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_17755){
var self__ = this;
var _17755__$1 = this;
return self__.meta17754;
}));

(cljs.core.async.t_cljs$core$async17753.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async17753.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async17753.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.blockable;
}));

(cljs.core.async.t_cljs$core$async17753.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.f;
}));

(cljs.core.async.t_cljs$core$async17753.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"blockable","blockable",-28395259,null),new cljs.core.Symbol(null,"meta17754","meta17754",1555629306,null)], null);
}));

(cljs.core.async.t_cljs$core$async17753.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async17753.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async17753");

(cljs.core.async.t_cljs$core$async17753.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async17753");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async17753.
 */
cljs.core.async.__GT_t_cljs$core$async17753 = (function cljs$core$async$__GT_t_cljs$core$async17753(f,blockable,meta17754){
return (new cljs.core.async.t_cljs$core$async17753(f,blockable,meta17754));
});


cljs.core.async.fn_handler = (function cljs$core$async$fn_handler(var_args){
var G__17750 = arguments.length;
switch (G__17750) {
case 1:
return cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1 = (function (f){
return cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2(f,true);
}));

(cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2 = (function (f,blockable){
return (new cljs.core.async.t_cljs$core$async17753(f,blockable,cljs.core.PersistentArrayMap.EMPTY));
}));

(cljs.core.async.fn_handler.cljs$lang$maxFixedArity = 2);

/**
 * Returns a fixed buffer of size n. When full, puts will block/park.
 */
cljs.core.async.buffer = (function cljs$core$async$buffer(n){
return cljs.core.async.impl.buffers.fixed_buffer(n);
});
/**
 * Returns a buffer of size n. When full, puts will complete but
 *   val will be dropped (no transfer).
 */
cljs.core.async.dropping_buffer = (function cljs$core$async$dropping_buffer(n){
return cljs.core.async.impl.buffers.dropping_buffer(n);
});
/**
 * Returns a buffer of size n. When full, puts will complete, and be
 *   buffered, but oldest elements in buffer will be dropped (not
 *   transferred).
 */
cljs.core.async.sliding_buffer = (function cljs$core$async$sliding_buffer(n){
return cljs.core.async.impl.buffers.sliding_buffer(n);
});
/**
 * Returns true if a channel created with buff will never block. That is to say,
 * puts into this buffer will never cause the buffer to be full. 
 */
cljs.core.async.unblocking_buffer_QMARK_ = (function cljs$core$async$unblocking_buffer_QMARK_(buff){
if((!((buff == null)))){
if(((false) || ((cljs.core.PROTOCOL_SENTINEL === buff.cljs$core$async$impl$protocols$UnblockingBuffer$)))){
return true;
} else {
if((!buff.cljs$lang$protocol_mask$partition$)){
return cljs.core.native_satisfies_QMARK_(cljs.core.async.impl.protocols.UnblockingBuffer,buff);
} else {
return false;
}
}
} else {
return cljs.core.native_satisfies_QMARK_(cljs.core.async.impl.protocols.UnblockingBuffer,buff);
}
});
/**
 * Creates a channel with an optional buffer, an optional transducer (like (map f),
 *   (filter p) etc or a composition thereof), and an optional exception handler.
 *   If buf-or-n is a number, will create and use a fixed buffer of that size. If a
 *   transducer is supplied a buffer must be specified. ex-handler must be a
 *   fn of one argument - if an exception occurs during transformation it will be called
 *   with the thrown value as an argument, and any non-nil return value will be placed
 *   in the channel.
 */
cljs.core.async.chan = (function cljs$core$async$chan(var_args){
var G__17789 = arguments.length;
switch (G__17789) {
case 0:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$0 = (function (){
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(null);
}));

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1 = (function (buf_or_n){
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3(buf_or_n,null,null);
}));

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$2 = (function (buf_or_n,xform){
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3(buf_or_n,xform,null);
}));

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3 = (function (buf_or_n,xform,ex_handler){
var buf_or_n__$1 = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(buf_or_n,(0)))?null:buf_or_n);
if(cljs.core.truth_(xform)){
if(cljs.core.truth_(buf_or_n__$1)){
} else {
throw (new Error(["Assert failed: ","buffer must be supplied when transducer is","\n","buf-or-n"].join('')));
}
} else {
}

return cljs.core.async.impl.channels.chan.cljs$core$IFn$_invoke$arity$3(((typeof buf_or_n__$1 === 'number')?cljs.core.async.buffer(buf_or_n__$1):buf_or_n__$1),xform,ex_handler);
}));

(cljs.core.async.chan.cljs$lang$maxFixedArity = 3);

/**
 * Creates a promise channel with an optional transducer, and an optional
 *   exception-handler. A promise channel can take exactly one value that consumers
 *   will receive. Once full, puts complete but val is dropped (no transfer).
 *   Consumers will block until either a value is placed in the channel or the
 *   channel is closed. See chan for the semantics of xform and ex-handler.
 */
cljs.core.async.promise_chan = (function cljs$core$async$promise_chan(var_args){
var G__17799 = arguments.length;
switch (G__17799) {
case 0:
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$0 = (function (){
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$1(null);
}));

(cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$1 = (function (xform){
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$2(xform,null);
}));

(cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$2 = (function (xform,ex_handler){
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3(cljs.core.async.impl.buffers.promise_buffer(),xform,ex_handler);
}));

(cljs.core.async.promise_chan.cljs$lang$maxFixedArity = 2);

/**
 * Returns a channel that will close after msecs
 */
cljs.core.async.timeout = (function cljs$core$async$timeout(msecs){
return cljs.core.async.impl.timers.timeout(msecs);
});
/**
 * takes a val from port. Must be called inside a (go ...) block. Will
 *   return nil if closed. Will park if nothing is available.
 *   Returns true unless port is already closed
 */
cljs.core.async._LT__BANG_ = (function cljs$core$async$_LT__BANG_(port){
throw (new Error("<! used not in (go ...) block"));
});
/**
 * Asynchronously takes a val from port, passing to fn1. Will pass nil
 * if closed. If on-caller? (default true) is true, and value is
 * immediately available, will call fn1 on calling thread.
 * Returns nil.
 */
cljs.core.async.take_BANG_ = (function cljs$core$async$take_BANG_(var_args){
var G__17814 = arguments.length;
switch (G__17814) {
case 2:
return cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$2 = (function (port,fn1){
return cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$3(port,fn1,true);
}));

(cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$3 = (function (port,fn1,on_caller_QMARK_){
var ret = cljs.core.async.impl.protocols.take_BANG_(port,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1(fn1));
if(cljs.core.truth_(ret)){
var val_20693 = cljs.core.deref(ret);
if(cljs.core.truth_(on_caller_QMARK_)){
(fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(val_20693) : fn1.call(null, val_20693));
} else {
cljs.core.async.impl.dispatch.run((function (){
return (fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(val_20693) : fn1.call(null, val_20693));
}));
}
} else {
}

return null;
}));

(cljs.core.async.take_BANG_.cljs$lang$maxFixedArity = 3);

cljs.core.async.nop = (function cljs$core$async$nop(_){
return null;
});
cljs.core.async.fhnop = cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1(cljs.core.async.nop);
/**
 * puts a val into port. nil values are not allowed. Must be called
 *   inside a (go ...) block. Will park if no buffer space is available.
 *   Returns true unless port is already closed.
 */
cljs.core.async._GT__BANG_ = (function cljs$core$async$_GT__BANG_(port,val){
throw (new Error(">! used not in (go ...) block"));
});
/**
 * Asynchronously puts a val into port, calling fn1 (if supplied) when
 * complete. nil values are not allowed. Will throw if closed. If
 * on-caller? (default true) is true, and the put is immediately
 * accepted, will call fn1 on calling thread.  Returns nil.
 */
cljs.core.async.put_BANG_ = (function cljs$core$async$put_BANG_(var_args){
var G__17823 = arguments.length;
switch (G__17823) {
case 2:
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2 = (function (port,val){
var temp__5802__auto__ = cljs.core.async.impl.protocols.put_BANG_(port,val,cljs.core.async.fhnop);
if(cljs.core.truth_(temp__5802__auto__)){
var ret = temp__5802__auto__;
return cljs.core.deref(ret);
} else {
return true;
}
}));

(cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3 = (function (port,val,fn1){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$4(port,val,fn1,true);
}));

(cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$4 = (function (port,val,fn1,on_caller_QMARK_){
var temp__5802__auto__ = cljs.core.async.impl.protocols.put_BANG_(port,val,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1(fn1));
if(cljs.core.truth_(temp__5802__auto__)){
var retb = temp__5802__auto__;
var ret = cljs.core.deref(retb);
if(cljs.core.truth_(on_caller_QMARK_)){
(fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(ret) : fn1.call(null, ret));
} else {
cljs.core.async.impl.dispatch.run((function (){
return (fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(ret) : fn1.call(null, ret));
}));
}

return ret;
} else {
return true;
}
}));

(cljs.core.async.put_BANG_.cljs$lang$maxFixedArity = 4);

cljs.core.async.close_BANG_ = (function cljs$core$async$close_BANG_(port){
return cljs.core.async.impl.protocols.close_BANG_(port);
});
cljs.core.async.random_array = (function cljs$core$async$random_array(n){
var a = (new Array(n));
var n__5593__auto___20705 = n;
var x_20706 = (0);
while(true){
if((x_20706 < n__5593__auto___20705)){
(a[x_20706] = x_20706);

var G__20707 = (x_20706 + (1));
x_20706 = G__20707;
continue;
} else {
}
break;
}

cljs.core.async.goog$module$goog$array.shuffle(a);

return a;
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async17832 = (function (flag,meta17833){
this.flag = flag;
this.meta17833 = meta17833;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async17832.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_17834,meta17833__$1){
var self__ = this;
var _17834__$1 = this;
return (new cljs.core.async.t_cljs$core$async17832(self__.flag,meta17833__$1));
}));

(cljs.core.async.t_cljs$core$async17832.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_17834){
var self__ = this;
var _17834__$1 = this;
return self__.meta17833;
}));

(cljs.core.async.t_cljs$core$async17832.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async17832.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.deref(self__.flag);
}));

(cljs.core.async.t_cljs$core$async17832.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async17832.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_(self__.flag,null);

return true;
}));

(cljs.core.async.t_cljs$core$async17832.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"flag","flag",-1565787888,null),new cljs.core.Symbol(null,"meta17833","meta17833",78110575,null)], null);
}));

(cljs.core.async.t_cljs$core$async17832.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async17832.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async17832");

(cljs.core.async.t_cljs$core$async17832.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async17832");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async17832.
 */
cljs.core.async.__GT_t_cljs$core$async17832 = (function cljs$core$async$__GT_t_cljs$core$async17832(flag,meta17833){
return (new cljs.core.async.t_cljs$core$async17832(flag,meta17833));
});


cljs.core.async.alt_flag = (function cljs$core$async$alt_flag(){
var flag = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(true);
return (new cljs.core.async.t_cljs$core$async17832(flag,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async17847 = (function (flag,cb,meta17848){
this.flag = flag;
this.cb = cb;
this.meta17848 = meta17848;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async17847.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_17849,meta17848__$1){
var self__ = this;
var _17849__$1 = this;
return (new cljs.core.async.t_cljs$core$async17847(self__.flag,self__.cb,meta17848__$1));
}));

(cljs.core.async.t_cljs$core$async17847.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_17849){
var self__ = this;
var _17849__$1 = this;
return self__.meta17848;
}));

(cljs.core.async.t_cljs$core$async17847.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async17847.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.active_QMARK_(self__.flag);
}));

(cljs.core.async.t_cljs$core$async17847.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async17847.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.async.impl.protocols.commit(self__.flag);

return self__.cb;
}));

(cljs.core.async.t_cljs$core$async17847.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"flag","flag",-1565787888,null),new cljs.core.Symbol(null,"cb","cb",-2064487928,null),new cljs.core.Symbol(null,"meta17848","meta17848",952197949,null)], null);
}));

(cljs.core.async.t_cljs$core$async17847.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async17847.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async17847");

(cljs.core.async.t_cljs$core$async17847.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async17847");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async17847.
 */
cljs.core.async.__GT_t_cljs$core$async17847 = (function cljs$core$async$__GT_t_cljs$core$async17847(flag,cb,meta17848){
return (new cljs.core.async.t_cljs$core$async17847(flag,cb,meta17848));
});


cljs.core.async.alt_handler = (function cljs$core$async$alt_handler(flag,cb){
return (new cljs.core.async.t_cljs$core$async17847(flag,cb,cljs.core.PersistentArrayMap.EMPTY));
});
/**
 * returns derefable [val port] if immediate, nil if enqueued
 */
cljs.core.async.do_alts = (function cljs$core$async$do_alts(fret,ports,opts){
if((cljs.core.count(ports) > (0))){
} else {
throw (new Error(["Assert failed: ","alts must have at least one channel operation","\n","(pos? (count ports))"].join('')));
}

var flag = cljs.core.async.alt_flag();
var n = cljs.core.count(ports);
var idxs = cljs.core.async.random_array(n);
var priority = new cljs.core.Keyword(null,"priority","priority",1431093715).cljs$core$IFn$_invoke$arity$1(opts);
var ret = (function (){var i = (0);
while(true){
if((i < n)){
var idx = (cljs.core.truth_(priority)?i:(idxs[i]));
var port = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(ports,idx);
var wport = ((cljs.core.vector_QMARK_(port))?(port.cljs$core$IFn$_invoke$arity$1 ? port.cljs$core$IFn$_invoke$arity$1((0)) : port.call(null, (0))):null);
var vbox = (cljs.core.truth_(wport)?(function (){var val = (port.cljs$core$IFn$_invoke$arity$1 ? port.cljs$core$IFn$_invoke$arity$1((1)) : port.call(null, (1)));
return cljs.core.async.impl.protocols.put_BANG_(wport,val,cljs.core.async.alt_handler(flag,((function (i,val,idx,port,wport,flag,n,idxs,priority){
return (function (p1__17857_SHARP_){
var G__17874 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [p1__17857_SHARP_,wport], null);
return (fret.cljs$core$IFn$_invoke$arity$1 ? fret.cljs$core$IFn$_invoke$arity$1(G__17874) : fret.call(null, G__17874));
});})(i,val,idx,port,wport,flag,n,idxs,priority))
));
})():cljs.core.async.impl.protocols.take_BANG_(port,cljs.core.async.alt_handler(flag,((function (i,idx,port,wport,flag,n,idxs,priority){
return (function (p1__17858_SHARP_){
var G__17875 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [p1__17858_SHARP_,port], null);
return (fret.cljs$core$IFn$_invoke$arity$1 ? fret.cljs$core$IFn$_invoke$arity$1(G__17875) : fret.call(null, G__17875));
});})(i,idx,port,wport,flag,n,idxs,priority))
)));
if(cljs.core.truth_(vbox)){
return cljs.core.async.impl.channels.box(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.deref(vbox),(function (){var or__5002__auto__ = wport;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return port;
}
})()], null));
} else {
var G__20715 = (i + (1));
i = G__20715;
continue;
}
} else {
return null;
}
break;
}
})();
var or__5002__auto__ = ret;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
if(cljs.core.contains_QMARK_(opts,new cljs.core.Keyword(null,"default","default",-1987822328))){
var temp__5804__auto__ = (function (){var and__5000__auto__ = flag.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1(null, );
if(cljs.core.truth_(and__5000__auto__)){
return flag.cljs$core$async$impl$protocols$Handler$commit$arity$1(null, );
} else {
return and__5000__auto__;
}
})();
if(cljs.core.truth_(temp__5804__auto__)){
var got = temp__5804__auto__;
return cljs.core.async.impl.channels.box(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"default","default",-1987822328).cljs$core$IFn$_invoke$arity$1(opts),new cljs.core.Keyword(null,"default","default",-1987822328)], null));
} else {
return null;
}
} else {
return null;
}
}
});
/**
 * Completes at most one of several channel operations. Must be called
 * inside a (go ...) block. ports is a vector of channel endpoints,
 * which can be either a channel to take from or a vector of
 *   [channel-to-put-to val-to-put], in any combination. Takes will be
 *   made as if by <!, and puts will be made as if by >!. Unless
 *   the :priority option is true, if more than one port operation is
 *   ready a non-deterministic choice will be made. If no operation is
 *   ready and a :default value is supplied, [default-val :default] will
 *   be returned, otherwise alts! will park until the first operation to
 *   become ready completes. Returns [val port] of the completed
 *   operation, where val is the value taken for takes, and a
 *   boolean (true unless already closed, as per put!) for puts.
 * 
 *   opts are passed as :key val ... Supported options:
 * 
 *   :default val - the value to use if none of the operations are immediately ready
 *   :priority true - (default nil) when true, the operations will be tried in order.
 * 
 *   Note: there is no guarantee that the port exps or val exprs will be
 *   used, nor in what order should they be, so they should not be
 *   depended upon for side effects.
 */
cljs.core.async.alts_BANG_ = (function cljs$core$async$alts_BANG_(var_args){
var args__5732__auto__ = [];
var len__5726__auto___20719 = arguments.length;
var i__5727__auto___20721 = (0);
while(true){
if((i__5727__auto___20721 < len__5726__auto___20719)){
args__5732__auto__.push((arguments[i__5727__auto___20721]));

var G__20722 = (i__5727__auto___20721 + (1));
i__5727__auto___20721 = G__20722;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((1) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((1)),(0),null)):null);
return cljs.core.async.alts_BANG_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5733__auto__);
});

(cljs.core.async.alts_BANG_.cljs$core$IFn$_invoke$arity$variadic = (function (ports,p__17942){
var map__17944 = p__17942;
var map__17944__$1 = cljs.core.__destructure_map(map__17944);
var opts = map__17944__$1;
throw (new Error("alts! used not in (go ...) block"));
}));

(cljs.core.async.alts_BANG_.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(cljs.core.async.alts_BANG_.cljs$lang$applyTo = (function (seq17927){
var G__17928 = cljs.core.first(seq17927);
var seq17927__$1 = cljs.core.next(seq17927);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__17928,seq17927__$1);
}));

/**
 * Puts a val into port if it's possible to do so immediately.
 *   nil values are not allowed. Never blocks. Returns true if offer succeeds.
 */
cljs.core.async.offer_BANG_ = (function cljs$core$async$offer_BANG_(port,val){
var ret = cljs.core.async.impl.protocols.put_BANG_(port,val,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2(cljs.core.async.nop,false));
if(cljs.core.truth_(ret)){
return cljs.core.deref(ret);
} else {
return null;
}
});
/**
 * Takes a val from port if it's possible to do so immediately.
 *   Never blocks. Returns value if successful, nil otherwise.
 */
cljs.core.async.poll_BANG_ = (function cljs$core$async$poll_BANG_(port){
var ret = cljs.core.async.impl.protocols.take_BANG_(port,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2(cljs.core.async.nop,false));
if(cljs.core.truth_(ret)){
return cljs.core.deref(ret);
} else {
return null;
}
});
/**
 * Takes elements from the from channel and supplies them to the to
 * channel. By default, the to channel will be closed when the from
 * channel closes, but can be determined by the close?  parameter. Will
 * stop consuming the from channel if the to channel closes
 */
cljs.core.async.pipe = (function cljs$core$async$pipe(var_args){
var G__17964 = arguments.length;
switch (G__17964) {
case 2:
return cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$2 = (function (from,to){
return cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$3(from,to,true);
}));

(cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$3 = (function (from,to,close_QMARK_){
var c__17689__auto___20730 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__17690__auto__ = (function (){var switch__17587__auto__ = (function (state_18029){
var state_val_18030 = (state_18029[(1)]);
if((state_val_18030 === (7))){
var inst_18015 = (state_18029[(2)]);
var state_18029__$1 = state_18029;
var statearr_18049_20731 = state_18029__$1;
(statearr_18049_20731[(2)] = inst_18015);

(statearr_18049_20731[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18030 === (1))){
var state_18029__$1 = state_18029;
var statearr_18051_20732 = state_18029__$1;
(statearr_18051_20732[(2)] = null);

(statearr_18051_20732[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18030 === (4))){
var inst_17996 = (state_18029[(7)]);
var inst_17996__$1 = (state_18029[(2)]);
var inst_17998 = (inst_17996__$1 == null);
var state_18029__$1 = (function (){var statearr_18052 = state_18029;
(statearr_18052[(7)] = inst_17996__$1);

return statearr_18052;
})();
if(cljs.core.truth_(inst_17998)){
var statearr_18053_20733 = state_18029__$1;
(statearr_18053_20733[(1)] = (5));

} else {
var statearr_18064_20734 = state_18029__$1;
(statearr_18064_20734[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18030 === (13))){
var state_18029__$1 = state_18029;
var statearr_18065_20735 = state_18029__$1;
(statearr_18065_20735[(2)] = null);

(statearr_18065_20735[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18030 === (6))){
var inst_17996 = (state_18029[(7)]);
var state_18029__$1 = state_18029;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_18029__$1,(11),to,inst_17996);
} else {
if((state_val_18030 === (3))){
var inst_18027 = (state_18029[(2)]);
var state_18029__$1 = state_18029;
return cljs.core.async.impl.ioc_helpers.return_chan(state_18029__$1,inst_18027);
} else {
if((state_val_18030 === (12))){
var state_18029__$1 = state_18029;
var statearr_18078_20736 = state_18029__$1;
(statearr_18078_20736[(2)] = null);

(statearr_18078_20736[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18030 === (2))){
var state_18029__$1 = state_18029;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_18029__$1,(4),from);
} else {
if((state_val_18030 === (11))){
var inst_18007 = (state_18029[(2)]);
var state_18029__$1 = state_18029;
if(cljs.core.truth_(inst_18007)){
var statearr_18085_20740 = state_18029__$1;
(statearr_18085_20740[(1)] = (12));

} else {
var statearr_18086_20741 = state_18029__$1;
(statearr_18086_20741[(1)] = (13));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18030 === (9))){
var state_18029__$1 = state_18029;
var statearr_18087_20742 = state_18029__$1;
(statearr_18087_20742[(2)] = null);

(statearr_18087_20742[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18030 === (5))){
var state_18029__$1 = state_18029;
if(cljs.core.truth_(close_QMARK_)){
var statearr_18088_20743 = state_18029__$1;
(statearr_18088_20743[(1)] = (8));

} else {
var statearr_18089_20744 = state_18029__$1;
(statearr_18089_20744[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18030 === (14))){
var inst_18013 = (state_18029[(2)]);
var state_18029__$1 = state_18029;
var statearr_18101_20745 = state_18029__$1;
(statearr_18101_20745[(2)] = inst_18013);

(statearr_18101_20745[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18030 === (10))){
var inst_18004 = (state_18029[(2)]);
var state_18029__$1 = state_18029;
var statearr_18102_20746 = state_18029__$1;
(statearr_18102_20746[(2)] = inst_18004);

(statearr_18102_20746[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18030 === (8))){
var inst_18001 = cljs.core.async.close_BANG_(to);
var state_18029__$1 = state_18029;
var statearr_18103_20747 = state_18029__$1;
(statearr_18103_20747[(2)] = inst_18001);

(statearr_18103_20747[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__17588__auto__ = null;
var cljs$core$async$state_machine__17588__auto____0 = (function (){
var statearr_18104 = [null,null,null,null,null,null,null,null];
(statearr_18104[(0)] = cljs$core$async$state_machine__17588__auto__);

(statearr_18104[(1)] = (1));

return statearr_18104;
});
var cljs$core$async$state_machine__17588__auto____1 = (function (state_18029){
while(true){
var ret_value__17589__auto__ = (function (){try{while(true){
var result__17590__auto__ = switch__17587__auto__(state_18029);
if(cljs.core.keyword_identical_QMARK_(result__17590__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__17590__auto__;
}
break;
}
}catch (e18111){var ex__17591__auto__ = e18111;
var statearr_18112_20751 = state_18029;
(statearr_18112_20751[(2)] = ex__17591__auto__);


if(cljs.core.seq((state_18029[(4)]))){
var statearr_18113_20752 = state_18029;
(statearr_18113_20752[(1)] = cljs.core.first((state_18029[(4)])));

} else {
throw ex__17591__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__17589__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__20753 = state_18029;
state_18029 = G__20753;
continue;
} else {
return ret_value__17589__auto__;
}
break;
}
});
cljs$core$async$state_machine__17588__auto__ = function(state_18029){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__17588__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__17588__auto____1.call(this,state_18029);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__17588__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__17588__auto____0;
cljs$core$async$state_machine__17588__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__17588__auto____1;
return cljs$core$async$state_machine__17588__auto__;
})()
})();
var state__17691__auto__ = (function (){var statearr_18114 = f__17690__auto__();
(statearr_18114[(6)] = c__17689__auto___20730);

return statearr_18114;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__17691__auto__);
}));


return to;
}));

(cljs.core.async.pipe.cljs$lang$maxFixedArity = 3);

cljs.core.async.pipeline_STAR_ = (function cljs$core$async$pipeline_STAR_(n,to,xf,from,close_QMARK_,ex_handler,type){
if((n > (0))){
} else {
throw (new Error("Assert failed: (pos? n)"));
}

var jobs = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(n);
var results = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(n);
var process__$1 = (function (p__18151){
var vec__18152 = p__18151;
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__18152,(0),null);
var p = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__18152,(1),null);
var job = vec__18152;
if((job == null)){
cljs.core.async.close_BANG_(results);

return null;
} else {
var res = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3((1),xf,ex_handler);
var c__17689__auto___20758 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__17690__auto__ = (function (){var switch__17587__auto__ = (function (state_18163){
var state_val_18164 = (state_18163[(1)]);
if((state_val_18164 === (1))){
var state_18163__$1 = state_18163;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_18163__$1,(2),res,v);
} else {
if((state_val_18164 === (2))){
var inst_18160 = (state_18163[(2)]);
var inst_18161 = cljs.core.async.close_BANG_(res);
var state_18163__$1 = (function (){var statearr_18191 = state_18163;
(statearr_18191[(7)] = inst_18160);

return statearr_18191;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_18163__$1,inst_18161);
} else {
return null;
}
}
});
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__17588__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__17588__auto____0 = (function (){
var statearr_18192 = [null,null,null,null,null,null,null,null];
(statearr_18192[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__17588__auto__);

(statearr_18192[(1)] = (1));

return statearr_18192;
});
var cljs$core$async$pipeline_STAR__$_state_machine__17588__auto____1 = (function (state_18163){
while(true){
var ret_value__17589__auto__ = (function (){try{while(true){
var result__17590__auto__ = switch__17587__auto__(state_18163);
if(cljs.core.keyword_identical_QMARK_(result__17590__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__17590__auto__;
}
break;
}
}catch (e18200){var ex__17591__auto__ = e18200;
var statearr_18205_20759 = state_18163;
(statearr_18205_20759[(2)] = ex__17591__auto__);


if(cljs.core.seq((state_18163[(4)]))){
var statearr_18211_20760 = state_18163;
(statearr_18211_20760[(1)] = cljs.core.first((state_18163[(4)])));

} else {
throw ex__17591__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__17589__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__20761 = state_18163;
state_18163 = G__20761;
continue;
} else {
return ret_value__17589__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__17588__auto__ = function(state_18163){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__17588__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__17588__auto____1.call(this,state_18163);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__17588__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__17588__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__17588__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__17588__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__17588__auto__;
})()
})();
var state__17691__auto__ = (function (){var statearr_18213 = f__17690__auto__();
(statearr_18213[(6)] = c__17689__auto___20758);

return statearr_18213;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__17691__auto__);
}));


cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(p,res);

return true;
}
});
var async = (function (p__18235){
var vec__18237 = p__18235;
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__18237,(0),null);
var p = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__18237,(1),null);
var job = vec__18237;
if((job == null)){
cljs.core.async.close_BANG_(results);

return null;
} else {
var res = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
(xf.cljs$core$IFn$_invoke$arity$2 ? xf.cljs$core$IFn$_invoke$arity$2(v,res) : xf.call(null, v,res));

cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(p,res);

return true;
}
});
var n__5593__auto___20762 = n;
var __20763 = (0);
while(true){
if((__20763 < n__5593__auto___20762)){
var G__18241_20764 = type;
var G__18241_20765__$1 = (((G__18241_20764 instanceof cljs.core.Keyword))?G__18241_20764.fqn:null);
switch (G__18241_20765__$1) {
case "compute":
var c__17689__auto___20773 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run(((function (__20763,c__17689__auto___20773,G__18241_20764,G__18241_20765__$1,n__5593__auto___20762,jobs,results,process__$1,async){
return (function (){
var f__17690__auto__ = (function (){var switch__17587__auto__ = ((function (__20763,c__17689__auto___20773,G__18241_20764,G__18241_20765__$1,n__5593__auto___20762,jobs,results,process__$1,async){
return (function (state_18254){
var state_val_18255 = (state_18254[(1)]);
if((state_val_18255 === (1))){
var state_18254__$1 = state_18254;
var statearr_18270_20782 = state_18254__$1;
(statearr_18270_20782[(2)] = null);

(statearr_18270_20782[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18255 === (2))){
var state_18254__$1 = state_18254;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_18254__$1,(4),jobs);
} else {
if((state_val_18255 === (3))){
var inst_18252 = (state_18254[(2)]);
var state_18254__$1 = state_18254;
return cljs.core.async.impl.ioc_helpers.return_chan(state_18254__$1,inst_18252);
} else {
if((state_val_18255 === (4))){
var inst_18244 = (state_18254[(2)]);
var inst_18245 = process__$1(inst_18244);
var state_18254__$1 = state_18254;
if(cljs.core.truth_(inst_18245)){
var statearr_18271_20796 = state_18254__$1;
(statearr_18271_20796[(1)] = (5));

} else {
var statearr_18272_20803 = state_18254__$1;
(statearr_18272_20803[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18255 === (5))){
var state_18254__$1 = state_18254;
var statearr_18273_20804 = state_18254__$1;
(statearr_18273_20804[(2)] = null);

(statearr_18273_20804[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18255 === (6))){
var state_18254__$1 = state_18254;
var statearr_18274_20805 = state_18254__$1;
(statearr_18274_20805[(2)] = null);

(statearr_18274_20805[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18255 === (7))){
var inst_18250 = (state_18254[(2)]);
var state_18254__$1 = state_18254;
var statearr_18275_20806 = state_18254__$1;
(statearr_18275_20806[(2)] = inst_18250);

(statearr_18275_20806[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
});})(__20763,c__17689__auto___20773,G__18241_20764,G__18241_20765__$1,n__5593__auto___20762,jobs,results,process__$1,async))
;
return ((function (__20763,switch__17587__auto__,c__17689__auto___20773,G__18241_20764,G__18241_20765__$1,n__5593__auto___20762,jobs,results,process__$1,async){
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__17588__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__17588__auto____0 = (function (){
var statearr_18277 = [null,null,null,null,null,null,null];
(statearr_18277[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__17588__auto__);

(statearr_18277[(1)] = (1));

return statearr_18277;
});
var cljs$core$async$pipeline_STAR__$_state_machine__17588__auto____1 = (function (state_18254){
while(true){
var ret_value__17589__auto__ = (function (){try{while(true){
var result__17590__auto__ = switch__17587__auto__(state_18254);
if(cljs.core.keyword_identical_QMARK_(result__17590__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__17590__auto__;
}
break;
}
}catch (e18279){var ex__17591__auto__ = e18279;
var statearr_18280_20814 = state_18254;
(statearr_18280_20814[(2)] = ex__17591__auto__);


if(cljs.core.seq((state_18254[(4)]))){
var statearr_18281_20815 = state_18254;
(statearr_18281_20815[(1)] = cljs.core.first((state_18254[(4)])));

} else {
throw ex__17591__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__17589__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__20820 = state_18254;
state_18254 = G__20820;
continue;
} else {
return ret_value__17589__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__17588__auto__ = function(state_18254){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__17588__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__17588__auto____1.call(this,state_18254);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__17588__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__17588__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__17588__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__17588__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__17588__auto__;
})()
;})(__20763,switch__17587__auto__,c__17689__auto___20773,G__18241_20764,G__18241_20765__$1,n__5593__auto___20762,jobs,results,process__$1,async))
})();
var state__17691__auto__ = (function (){var statearr_18282 = f__17690__auto__();
(statearr_18282[(6)] = c__17689__auto___20773);

return statearr_18282;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__17691__auto__);
});})(__20763,c__17689__auto___20773,G__18241_20764,G__18241_20765__$1,n__5593__auto___20762,jobs,results,process__$1,async))
);


break;
case "async":
var c__17689__auto___20821 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run(((function (__20763,c__17689__auto___20821,G__18241_20764,G__18241_20765__$1,n__5593__auto___20762,jobs,results,process__$1,async){
return (function (){
var f__17690__auto__ = (function (){var switch__17587__auto__ = ((function (__20763,c__17689__auto___20821,G__18241_20764,G__18241_20765__$1,n__5593__auto___20762,jobs,results,process__$1,async){
return (function (state_18296){
var state_val_18297 = (state_18296[(1)]);
if((state_val_18297 === (1))){
var state_18296__$1 = state_18296;
var statearr_18298_20823 = state_18296__$1;
(statearr_18298_20823[(2)] = null);

(statearr_18298_20823[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18297 === (2))){
var state_18296__$1 = state_18296;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_18296__$1,(4),jobs);
} else {
if((state_val_18297 === (3))){
var inst_18294 = (state_18296[(2)]);
var state_18296__$1 = state_18296;
return cljs.core.async.impl.ioc_helpers.return_chan(state_18296__$1,inst_18294);
} else {
if((state_val_18297 === (4))){
var inst_18286 = (state_18296[(2)]);
var inst_18287 = async(inst_18286);
var state_18296__$1 = state_18296;
if(cljs.core.truth_(inst_18287)){
var statearr_18299_20824 = state_18296__$1;
(statearr_18299_20824[(1)] = (5));

} else {
var statearr_18300_20825 = state_18296__$1;
(statearr_18300_20825[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18297 === (5))){
var state_18296__$1 = state_18296;
var statearr_18302_20826 = state_18296__$1;
(statearr_18302_20826[(2)] = null);

(statearr_18302_20826[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18297 === (6))){
var state_18296__$1 = state_18296;
var statearr_18303_20827 = state_18296__$1;
(statearr_18303_20827[(2)] = null);

(statearr_18303_20827[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18297 === (7))){
var inst_18292 = (state_18296[(2)]);
var state_18296__$1 = state_18296;
var statearr_18304_20828 = state_18296__$1;
(statearr_18304_20828[(2)] = inst_18292);

(statearr_18304_20828[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
});})(__20763,c__17689__auto___20821,G__18241_20764,G__18241_20765__$1,n__5593__auto___20762,jobs,results,process__$1,async))
;
return ((function (__20763,switch__17587__auto__,c__17689__auto___20821,G__18241_20764,G__18241_20765__$1,n__5593__auto___20762,jobs,results,process__$1,async){
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__17588__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__17588__auto____0 = (function (){
var statearr_18305 = [null,null,null,null,null,null,null];
(statearr_18305[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__17588__auto__);

(statearr_18305[(1)] = (1));

return statearr_18305;
});
var cljs$core$async$pipeline_STAR__$_state_machine__17588__auto____1 = (function (state_18296){
while(true){
var ret_value__17589__auto__ = (function (){try{while(true){
var result__17590__auto__ = switch__17587__auto__(state_18296);
if(cljs.core.keyword_identical_QMARK_(result__17590__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__17590__auto__;
}
break;
}
}catch (e18306){var ex__17591__auto__ = e18306;
var statearr_18307_20832 = state_18296;
(statearr_18307_20832[(2)] = ex__17591__auto__);


if(cljs.core.seq((state_18296[(4)]))){
var statearr_18308_20833 = state_18296;
(statearr_18308_20833[(1)] = cljs.core.first((state_18296[(4)])));

} else {
throw ex__17591__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__17589__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__20834 = state_18296;
state_18296 = G__20834;
continue;
} else {
return ret_value__17589__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__17588__auto__ = function(state_18296){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__17588__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__17588__auto____1.call(this,state_18296);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__17588__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__17588__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__17588__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__17588__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__17588__auto__;
})()
;})(__20763,switch__17587__auto__,c__17689__auto___20821,G__18241_20764,G__18241_20765__$1,n__5593__auto___20762,jobs,results,process__$1,async))
})();
var state__17691__auto__ = (function (){var statearr_18310 = f__17690__auto__();
(statearr_18310[(6)] = c__17689__auto___20821);

return statearr_18310;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__17691__auto__);
});})(__20763,c__17689__auto___20821,G__18241_20764,G__18241_20765__$1,n__5593__auto___20762,jobs,results,process__$1,async))
);


break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__18241_20765__$1)].join('')));

}

var G__20835 = (__20763 + (1));
__20763 = G__20835;
continue;
} else {
}
break;
}

var c__17689__auto___20836 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__17690__auto__ = (function (){var switch__17587__auto__ = (function (state_18335){
var state_val_18336 = (state_18335[(1)]);
if((state_val_18336 === (7))){
var inst_18331 = (state_18335[(2)]);
var state_18335__$1 = state_18335;
var statearr_18337_20837 = state_18335__$1;
(statearr_18337_20837[(2)] = inst_18331);

(statearr_18337_20837[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18336 === (1))){
var state_18335__$1 = state_18335;
var statearr_18338_20838 = state_18335__$1;
(statearr_18338_20838[(2)] = null);

(statearr_18338_20838[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18336 === (4))){
var inst_18314 = (state_18335[(7)]);
var inst_18314__$1 = (state_18335[(2)]);
var inst_18315 = (inst_18314__$1 == null);
var state_18335__$1 = (function (){var statearr_18339 = state_18335;
(statearr_18339[(7)] = inst_18314__$1);

return statearr_18339;
})();
if(cljs.core.truth_(inst_18315)){
var statearr_18340_20842 = state_18335__$1;
(statearr_18340_20842[(1)] = (5));

} else {
var statearr_18341_20843 = state_18335__$1;
(statearr_18341_20843[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18336 === (6))){
var inst_18320 = (state_18335[(8)]);
var inst_18314 = (state_18335[(7)]);
var inst_18320__$1 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
var inst_18322 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_18323 = [inst_18314,inst_18320__$1];
var inst_18324 = (new cljs.core.PersistentVector(null,2,(5),inst_18322,inst_18323,null));
var state_18335__$1 = (function (){var statearr_18345 = state_18335;
(statearr_18345[(8)] = inst_18320__$1);

return statearr_18345;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_18335__$1,(8),jobs,inst_18324);
} else {
if((state_val_18336 === (3))){
var inst_18333 = (state_18335[(2)]);
var state_18335__$1 = state_18335;
return cljs.core.async.impl.ioc_helpers.return_chan(state_18335__$1,inst_18333);
} else {
if((state_val_18336 === (2))){
var state_18335__$1 = state_18335;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_18335__$1,(4),from);
} else {
if((state_val_18336 === (9))){
var inst_18328 = (state_18335[(2)]);
var state_18335__$1 = (function (){var statearr_18347 = state_18335;
(statearr_18347[(9)] = inst_18328);

return statearr_18347;
})();
var statearr_18348_20844 = state_18335__$1;
(statearr_18348_20844[(2)] = null);

(statearr_18348_20844[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18336 === (5))){
var inst_18317 = cljs.core.async.close_BANG_(jobs);
var state_18335__$1 = state_18335;
var statearr_18349_20845 = state_18335__$1;
(statearr_18349_20845[(2)] = inst_18317);

(statearr_18349_20845[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18336 === (8))){
var inst_18320 = (state_18335[(8)]);
var inst_18326 = (state_18335[(2)]);
var state_18335__$1 = (function (){var statearr_18350 = state_18335;
(statearr_18350[(10)] = inst_18326);

return statearr_18350;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_18335__$1,(9),results,inst_18320);
} else {
return null;
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__17588__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__17588__auto____0 = (function (){
var statearr_18351 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_18351[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__17588__auto__);

(statearr_18351[(1)] = (1));

return statearr_18351;
});
var cljs$core$async$pipeline_STAR__$_state_machine__17588__auto____1 = (function (state_18335){
while(true){
var ret_value__17589__auto__ = (function (){try{while(true){
var result__17590__auto__ = switch__17587__auto__(state_18335);
if(cljs.core.keyword_identical_QMARK_(result__17590__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__17590__auto__;
}
break;
}
}catch (e18352){var ex__17591__auto__ = e18352;
var statearr_18353_20846 = state_18335;
(statearr_18353_20846[(2)] = ex__17591__auto__);


if(cljs.core.seq((state_18335[(4)]))){
var statearr_18354_20847 = state_18335;
(statearr_18354_20847[(1)] = cljs.core.first((state_18335[(4)])));

} else {
throw ex__17591__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__17589__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__20848 = state_18335;
state_18335 = G__20848;
continue;
} else {
return ret_value__17589__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__17588__auto__ = function(state_18335){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__17588__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__17588__auto____1.call(this,state_18335);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__17588__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__17588__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__17588__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__17588__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__17588__auto__;
})()
})();
var state__17691__auto__ = (function (){var statearr_18355 = f__17690__auto__();
(statearr_18355[(6)] = c__17689__auto___20836);

return statearr_18355;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__17691__auto__);
}));


var c__17689__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__17690__auto__ = (function (){var switch__17587__auto__ = (function (state_18396){
var state_val_18397 = (state_18396[(1)]);
if((state_val_18397 === (7))){
var inst_18392 = (state_18396[(2)]);
var state_18396__$1 = state_18396;
var statearr_18399_20849 = state_18396__$1;
(statearr_18399_20849[(2)] = inst_18392);

(statearr_18399_20849[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18397 === (20))){
var state_18396__$1 = state_18396;
var statearr_18400_20850 = state_18396__$1;
(statearr_18400_20850[(2)] = null);

(statearr_18400_20850[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18397 === (1))){
var state_18396__$1 = state_18396;
var statearr_18406_20851 = state_18396__$1;
(statearr_18406_20851[(2)] = null);

(statearr_18406_20851[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18397 === (4))){
var inst_18361 = (state_18396[(7)]);
var inst_18361__$1 = (state_18396[(2)]);
var inst_18362 = (inst_18361__$1 == null);
var state_18396__$1 = (function (){var statearr_18407 = state_18396;
(statearr_18407[(7)] = inst_18361__$1);

return statearr_18407;
})();
if(cljs.core.truth_(inst_18362)){
var statearr_18408_20855 = state_18396__$1;
(statearr_18408_20855[(1)] = (5));

} else {
var statearr_18409_20856 = state_18396__$1;
(statearr_18409_20856[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18397 === (15))){
var inst_18374 = (state_18396[(8)]);
var state_18396__$1 = state_18396;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_18396__$1,(18),to,inst_18374);
} else {
if((state_val_18397 === (21))){
var inst_18387 = (state_18396[(2)]);
var state_18396__$1 = state_18396;
var statearr_18411_20857 = state_18396__$1;
(statearr_18411_20857[(2)] = inst_18387);

(statearr_18411_20857[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18397 === (13))){
var inst_18389 = (state_18396[(2)]);
var state_18396__$1 = (function (){var statearr_18413 = state_18396;
(statearr_18413[(9)] = inst_18389);

return statearr_18413;
})();
var statearr_18414_20858 = state_18396__$1;
(statearr_18414_20858[(2)] = null);

(statearr_18414_20858[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18397 === (6))){
var inst_18361 = (state_18396[(7)]);
var state_18396__$1 = state_18396;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_18396__$1,(11),inst_18361);
} else {
if((state_val_18397 === (17))){
var inst_18382 = (state_18396[(2)]);
var state_18396__$1 = state_18396;
if(cljs.core.truth_(inst_18382)){
var statearr_18415_20860 = state_18396__$1;
(statearr_18415_20860[(1)] = (19));

} else {
var statearr_18416_20861 = state_18396__$1;
(statearr_18416_20861[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18397 === (3))){
var inst_18394 = (state_18396[(2)]);
var state_18396__$1 = state_18396;
return cljs.core.async.impl.ioc_helpers.return_chan(state_18396__$1,inst_18394);
} else {
if((state_val_18397 === (12))){
var inst_18371 = (state_18396[(10)]);
var state_18396__$1 = state_18396;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_18396__$1,(14),inst_18371);
} else {
if((state_val_18397 === (2))){
var state_18396__$1 = state_18396;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_18396__$1,(4),results);
} else {
if((state_val_18397 === (19))){
var state_18396__$1 = state_18396;
var statearr_18421_20862 = state_18396__$1;
(statearr_18421_20862[(2)] = null);

(statearr_18421_20862[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18397 === (11))){
var inst_18371 = (state_18396[(2)]);
var state_18396__$1 = (function (){var statearr_18422 = state_18396;
(statearr_18422[(10)] = inst_18371);

return statearr_18422;
})();
var statearr_18423_20863 = state_18396__$1;
(statearr_18423_20863[(2)] = null);

(statearr_18423_20863[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18397 === (9))){
var state_18396__$1 = state_18396;
var statearr_18424_20864 = state_18396__$1;
(statearr_18424_20864[(2)] = null);

(statearr_18424_20864[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18397 === (5))){
var state_18396__$1 = state_18396;
if(cljs.core.truth_(close_QMARK_)){
var statearr_18425_20866 = state_18396__$1;
(statearr_18425_20866[(1)] = (8));

} else {
var statearr_18426_20867 = state_18396__$1;
(statearr_18426_20867[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18397 === (14))){
var inst_18376 = (state_18396[(11)]);
var inst_18374 = (state_18396[(8)]);
var inst_18374__$1 = (state_18396[(2)]);
var inst_18375 = (inst_18374__$1 == null);
var inst_18376__$1 = cljs.core.not(inst_18375);
var state_18396__$1 = (function (){var statearr_18427 = state_18396;
(statearr_18427[(11)] = inst_18376__$1);

(statearr_18427[(8)] = inst_18374__$1);

return statearr_18427;
})();
if(inst_18376__$1){
var statearr_18428_20868 = state_18396__$1;
(statearr_18428_20868[(1)] = (15));

} else {
var statearr_18429_20869 = state_18396__$1;
(statearr_18429_20869[(1)] = (16));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18397 === (16))){
var inst_18376 = (state_18396[(11)]);
var state_18396__$1 = state_18396;
var statearr_18430_20870 = state_18396__$1;
(statearr_18430_20870[(2)] = inst_18376);

(statearr_18430_20870[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18397 === (10))){
var inst_18368 = (state_18396[(2)]);
var state_18396__$1 = state_18396;
var statearr_18431_20874 = state_18396__$1;
(statearr_18431_20874[(2)] = inst_18368);

(statearr_18431_20874[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18397 === (18))){
var inst_18379 = (state_18396[(2)]);
var state_18396__$1 = state_18396;
var statearr_18432_20876 = state_18396__$1;
(statearr_18432_20876[(2)] = inst_18379);

(statearr_18432_20876[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18397 === (8))){
var inst_18365 = cljs.core.async.close_BANG_(to);
var state_18396__$1 = state_18396;
var statearr_18433_20877 = state_18396__$1;
(statearr_18433_20877[(2)] = inst_18365);

(statearr_18433_20877[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__17588__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__17588__auto____0 = (function (){
var statearr_18435 = [null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_18435[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__17588__auto__);

(statearr_18435[(1)] = (1));

return statearr_18435;
});
var cljs$core$async$pipeline_STAR__$_state_machine__17588__auto____1 = (function (state_18396){
while(true){
var ret_value__17589__auto__ = (function (){try{while(true){
var result__17590__auto__ = switch__17587__auto__(state_18396);
if(cljs.core.keyword_identical_QMARK_(result__17590__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__17590__auto__;
}
break;
}
}catch (e18436){var ex__17591__auto__ = e18436;
var statearr_18439_20882 = state_18396;
(statearr_18439_20882[(2)] = ex__17591__auto__);


if(cljs.core.seq((state_18396[(4)]))){
var statearr_18440_20883 = state_18396;
(statearr_18440_20883[(1)] = cljs.core.first((state_18396[(4)])));

} else {
throw ex__17591__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__17589__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__20885 = state_18396;
state_18396 = G__20885;
continue;
} else {
return ret_value__17589__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__17588__auto__ = function(state_18396){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__17588__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__17588__auto____1.call(this,state_18396);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__17588__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__17588__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__17588__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__17588__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__17588__auto__;
})()
})();
var state__17691__auto__ = (function (){var statearr_18441 = f__17690__auto__();
(statearr_18441[(6)] = c__17689__auto__);

return statearr_18441;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__17691__auto__);
}));

return c__17689__auto__;
});
/**
 * Takes elements from the from channel and supplies them to the to
 *   channel, subject to the async function af, with parallelism n. af
 *   must be a function of two arguments, the first an input value and
 *   the second a channel on which to place the result(s). The
 *   presumption is that af will return immediately, having launched some
 *   asynchronous operation whose completion/callback will put results on
 *   the channel, then close! it. Outputs will be returned in order
 *   relative to the inputs. By default, the to channel will be closed
 *   when the from channel closes, but can be determined by the close?
 *   parameter. Will stop consuming the from channel if the to channel
 *   closes. See also pipeline, pipeline-blocking.
 */
cljs.core.async.pipeline_async = (function cljs$core$async$pipeline_async(var_args){
var G__18443 = arguments.length;
switch (G__18443) {
case 4:
return cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
case 5:
return cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$5((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$4 = (function (n,to,af,from){
return cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$5(n,to,af,from,true);
}));

(cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$5 = (function (n,to,af,from,close_QMARK_){
return cljs.core.async.pipeline_STAR_(n,to,af,from,close_QMARK_,null,new cljs.core.Keyword(null,"async","async",1050769601));
}));

(cljs.core.async.pipeline_async.cljs$lang$maxFixedArity = 5);

/**
 * Takes elements from the from channel and supplies them to the to
 *   channel, subject to the transducer xf, with parallelism n. Because
 *   it is parallel, the transducer will be applied independently to each
 *   element, not across elements, and may produce zero or more outputs
 *   per input.  Outputs will be returned in order relative to the
 *   inputs. By default, the to channel will be closed when the from
 *   channel closes, but can be determined by the close?  parameter. Will
 *   stop consuming the from channel if the to channel closes.
 * 
 *   Note this is supplied for API compatibility with the Clojure version.
 *   Values of N > 1 will not result in actual concurrency in a
 *   single-threaded runtime.
 */
cljs.core.async.pipeline = (function cljs$core$async$pipeline(var_args){
var G__18448 = arguments.length;
switch (G__18448) {
case 4:
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
case 5:
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$5((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]));

break;
case 6:
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$6((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),(arguments[(5)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$4 = (function (n,to,xf,from){
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$5(n,to,xf,from,true);
}));

(cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$5 = (function (n,to,xf,from,close_QMARK_){
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$6(n,to,xf,from,close_QMARK_,null);
}));

(cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$6 = (function (n,to,xf,from,close_QMARK_,ex_handler){
return cljs.core.async.pipeline_STAR_(n,to,xf,from,close_QMARK_,ex_handler,new cljs.core.Keyword(null,"compute","compute",1555393130));
}));

(cljs.core.async.pipeline.cljs$lang$maxFixedArity = 6);

/**
 * Takes a predicate and a source channel and returns a vector of two
 *   channels, the first of which will contain the values for which the
 *   predicate returned true, the second those for which it returned
 *   false.
 * 
 *   The out channels will be unbuffered by default, or two buf-or-ns can
 *   be supplied. The channels will close after the source channel has
 *   closed.
 */
cljs.core.async.split = (function cljs$core$async$split(var_args){
var G__18458 = arguments.length;
switch (G__18458) {
case 2:
return cljs.core.async.split.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 4:
return cljs.core.async.split.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.split.cljs$core$IFn$_invoke$arity$2 = (function (p,ch){
return cljs.core.async.split.cljs$core$IFn$_invoke$arity$4(p,ch,null,null);
}));

(cljs.core.async.split.cljs$core$IFn$_invoke$arity$4 = (function (p,ch,t_buf_or_n,f_buf_or_n){
var tc = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(t_buf_or_n);
var fc = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(f_buf_or_n);
var c__17689__auto___20890 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__17690__auto__ = (function (){var switch__17587__auto__ = (function (state_18490){
var state_val_18491 = (state_18490[(1)]);
if((state_val_18491 === (7))){
var inst_18486 = (state_18490[(2)]);
var state_18490__$1 = state_18490;
var statearr_18495_20893 = state_18490__$1;
(statearr_18495_20893[(2)] = inst_18486);

(statearr_18495_20893[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18491 === (1))){
var state_18490__$1 = state_18490;
var statearr_18497_20894 = state_18490__$1;
(statearr_18497_20894[(2)] = null);

(statearr_18497_20894[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18491 === (4))){
var inst_18466 = (state_18490[(7)]);
var inst_18466__$1 = (state_18490[(2)]);
var inst_18467 = (inst_18466__$1 == null);
var state_18490__$1 = (function (){var statearr_18498 = state_18490;
(statearr_18498[(7)] = inst_18466__$1);

return statearr_18498;
})();
if(cljs.core.truth_(inst_18467)){
var statearr_18499_20896 = state_18490__$1;
(statearr_18499_20896[(1)] = (5));

} else {
var statearr_18500_20897 = state_18490__$1;
(statearr_18500_20897[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18491 === (13))){
var state_18490__$1 = state_18490;
var statearr_18501_20898 = state_18490__$1;
(statearr_18501_20898[(2)] = null);

(statearr_18501_20898[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18491 === (6))){
var inst_18466 = (state_18490[(7)]);
var inst_18473 = (p.cljs$core$IFn$_invoke$arity$1 ? p.cljs$core$IFn$_invoke$arity$1(inst_18466) : p.call(null, inst_18466));
var state_18490__$1 = state_18490;
if(cljs.core.truth_(inst_18473)){
var statearr_18502_20899 = state_18490__$1;
(statearr_18502_20899[(1)] = (9));

} else {
var statearr_18503_20900 = state_18490__$1;
(statearr_18503_20900[(1)] = (10));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18491 === (3))){
var inst_18488 = (state_18490[(2)]);
var state_18490__$1 = state_18490;
return cljs.core.async.impl.ioc_helpers.return_chan(state_18490__$1,inst_18488);
} else {
if((state_val_18491 === (12))){
var state_18490__$1 = state_18490;
var statearr_18505_20901 = state_18490__$1;
(statearr_18505_20901[(2)] = null);

(statearr_18505_20901[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18491 === (2))){
var state_18490__$1 = state_18490;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_18490__$1,(4),ch);
} else {
if((state_val_18491 === (11))){
var inst_18466 = (state_18490[(7)]);
var inst_18477 = (state_18490[(2)]);
var state_18490__$1 = state_18490;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_18490__$1,(8),inst_18477,inst_18466);
} else {
if((state_val_18491 === (9))){
var state_18490__$1 = state_18490;
var statearr_18506_20903 = state_18490__$1;
(statearr_18506_20903[(2)] = tc);

(statearr_18506_20903[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18491 === (5))){
var inst_18469 = cljs.core.async.close_BANG_(tc);
var inst_18471 = cljs.core.async.close_BANG_(fc);
var state_18490__$1 = (function (){var statearr_18507 = state_18490;
(statearr_18507[(8)] = inst_18469);

return statearr_18507;
})();
var statearr_18508_20905 = state_18490__$1;
(statearr_18508_20905[(2)] = inst_18471);

(statearr_18508_20905[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18491 === (14))){
var inst_18484 = (state_18490[(2)]);
var state_18490__$1 = state_18490;
var statearr_18509_20906 = state_18490__$1;
(statearr_18509_20906[(2)] = inst_18484);

(statearr_18509_20906[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18491 === (10))){
var state_18490__$1 = state_18490;
var statearr_18511_20907 = state_18490__$1;
(statearr_18511_20907[(2)] = fc);

(statearr_18511_20907[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18491 === (8))){
var inst_18479 = (state_18490[(2)]);
var state_18490__$1 = state_18490;
if(cljs.core.truth_(inst_18479)){
var statearr_18512_20908 = state_18490__$1;
(statearr_18512_20908[(1)] = (12));

} else {
var statearr_18513_20909 = state_18490__$1;
(statearr_18513_20909[(1)] = (13));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__17588__auto__ = null;
var cljs$core$async$state_machine__17588__auto____0 = (function (){
var statearr_18514 = [null,null,null,null,null,null,null,null,null];
(statearr_18514[(0)] = cljs$core$async$state_machine__17588__auto__);

(statearr_18514[(1)] = (1));

return statearr_18514;
});
var cljs$core$async$state_machine__17588__auto____1 = (function (state_18490){
while(true){
var ret_value__17589__auto__ = (function (){try{while(true){
var result__17590__auto__ = switch__17587__auto__(state_18490);
if(cljs.core.keyword_identical_QMARK_(result__17590__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__17590__auto__;
}
break;
}
}catch (e18515){var ex__17591__auto__ = e18515;
var statearr_18516_20910 = state_18490;
(statearr_18516_20910[(2)] = ex__17591__auto__);


if(cljs.core.seq((state_18490[(4)]))){
var statearr_18517_20911 = state_18490;
(statearr_18517_20911[(1)] = cljs.core.first((state_18490[(4)])));

} else {
throw ex__17591__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__17589__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__20913 = state_18490;
state_18490 = G__20913;
continue;
} else {
return ret_value__17589__auto__;
}
break;
}
});
cljs$core$async$state_machine__17588__auto__ = function(state_18490){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__17588__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__17588__auto____1.call(this,state_18490);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__17588__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__17588__auto____0;
cljs$core$async$state_machine__17588__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__17588__auto____1;
return cljs$core$async$state_machine__17588__auto__;
})()
})();
var state__17691__auto__ = (function (){var statearr_18519 = f__17690__auto__();
(statearr_18519[(6)] = c__17689__auto___20890);

return statearr_18519;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__17691__auto__);
}));


return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [tc,fc], null);
}));

(cljs.core.async.split.cljs$lang$maxFixedArity = 4);

/**
 * f should be a function of 2 arguments. Returns a channel containing
 *   the single result of applying f to init and the first item from the
 *   channel, then applying f to that result and the 2nd item, etc. If
 *   the channel closes without yielding items, returns init and f is not
 *   called. ch must close before reduce produces a result.
 */
cljs.core.async.reduce = (function cljs$core$async$reduce(f,init,ch){
var c__17689__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__17690__auto__ = (function (){var switch__17587__auto__ = (function (state_18542){
var state_val_18543 = (state_18542[(1)]);
if((state_val_18543 === (7))){
var inst_18538 = (state_18542[(2)]);
var state_18542__$1 = state_18542;
var statearr_18544_20914 = state_18542__$1;
(statearr_18544_20914[(2)] = inst_18538);

(statearr_18544_20914[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18543 === (1))){
var inst_18520 = init;
var inst_18521 = inst_18520;
var state_18542__$1 = (function (){var statearr_18545 = state_18542;
(statearr_18545[(7)] = inst_18521);

return statearr_18545;
})();
var statearr_18546_20915 = state_18542__$1;
(statearr_18546_20915[(2)] = null);

(statearr_18546_20915[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18543 === (4))){
var inst_18524 = (state_18542[(8)]);
var inst_18524__$1 = (state_18542[(2)]);
var inst_18525 = (inst_18524__$1 == null);
var state_18542__$1 = (function (){var statearr_18547 = state_18542;
(statearr_18547[(8)] = inst_18524__$1);

return statearr_18547;
})();
if(cljs.core.truth_(inst_18525)){
var statearr_18548_20919 = state_18542__$1;
(statearr_18548_20919[(1)] = (5));

} else {
var statearr_18549_20920 = state_18542__$1;
(statearr_18549_20920[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18543 === (6))){
var inst_18521 = (state_18542[(7)]);
var inst_18528 = (state_18542[(9)]);
var inst_18524 = (state_18542[(8)]);
var inst_18528__$1 = (f.cljs$core$IFn$_invoke$arity$2 ? f.cljs$core$IFn$_invoke$arity$2(inst_18521,inst_18524) : f.call(null, inst_18521,inst_18524));
var inst_18529 = cljs.core.reduced_QMARK_(inst_18528__$1);
var state_18542__$1 = (function (){var statearr_18550 = state_18542;
(statearr_18550[(9)] = inst_18528__$1);

return statearr_18550;
})();
if(inst_18529){
var statearr_18552_20923 = state_18542__$1;
(statearr_18552_20923[(1)] = (8));

} else {
var statearr_18553_20924 = state_18542__$1;
(statearr_18553_20924[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18543 === (3))){
var inst_18540 = (state_18542[(2)]);
var state_18542__$1 = state_18542;
return cljs.core.async.impl.ioc_helpers.return_chan(state_18542__$1,inst_18540);
} else {
if((state_val_18543 === (2))){
var state_18542__$1 = state_18542;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_18542__$1,(4),ch);
} else {
if((state_val_18543 === (9))){
var inst_18528 = (state_18542[(9)]);
var inst_18521 = inst_18528;
var state_18542__$1 = (function (){var statearr_18554 = state_18542;
(statearr_18554[(7)] = inst_18521);

return statearr_18554;
})();
var statearr_18555_20932 = state_18542__$1;
(statearr_18555_20932[(2)] = null);

(statearr_18555_20932[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18543 === (5))){
var inst_18521 = (state_18542[(7)]);
var state_18542__$1 = state_18542;
var statearr_18557_20933 = state_18542__$1;
(statearr_18557_20933[(2)] = inst_18521);

(statearr_18557_20933[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18543 === (10))){
var inst_18536 = (state_18542[(2)]);
var state_18542__$1 = state_18542;
var statearr_18558_20935 = state_18542__$1;
(statearr_18558_20935[(2)] = inst_18536);

(statearr_18558_20935[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18543 === (8))){
var inst_18528 = (state_18542[(9)]);
var inst_18532 = cljs.core.deref(inst_18528);
var state_18542__$1 = state_18542;
var statearr_18559_20937 = state_18542__$1;
(statearr_18559_20937[(2)] = inst_18532);

(statearr_18559_20937[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$reduce_$_state_machine__17588__auto__ = null;
var cljs$core$async$reduce_$_state_machine__17588__auto____0 = (function (){
var statearr_18561 = [null,null,null,null,null,null,null,null,null,null];
(statearr_18561[(0)] = cljs$core$async$reduce_$_state_machine__17588__auto__);

(statearr_18561[(1)] = (1));

return statearr_18561;
});
var cljs$core$async$reduce_$_state_machine__17588__auto____1 = (function (state_18542){
while(true){
var ret_value__17589__auto__ = (function (){try{while(true){
var result__17590__auto__ = switch__17587__auto__(state_18542);
if(cljs.core.keyword_identical_QMARK_(result__17590__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__17590__auto__;
}
break;
}
}catch (e18563){var ex__17591__auto__ = e18563;
var statearr_18564_20942 = state_18542;
(statearr_18564_20942[(2)] = ex__17591__auto__);


if(cljs.core.seq((state_18542[(4)]))){
var statearr_18565_20943 = state_18542;
(statearr_18565_20943[(1)] = cljs.core.first((state_18542[(4)])));

} else {
throw ex__17591__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__17589__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__20944 = state_18542;
state_18542 = G__20944;
continue;
} else {
return ret_value__17589__auto__;
}
break;
}
});
cljs$core$async$reduce_$_state_machine__17588__auto__ = function(state_18542){
switch(arguments.length){
case 0:
return cljs$core$async$reduce_$_state_machine__17588__auto____0.call(this);
case 1:
return cljs$core$async$reduce_$_state_machine__17588__auto____1.call(this,state_18542);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$reduce_$_state_machine__17588__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$reduce_$_state_machine__17588__auto____0;
cljs$core$async$reduce_$_state_machine__17588__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$reduce_$_state_machine__17588__auto____1;
return cljs$core$async$reduce_$_state_machine__17588__auto__;
})()
})();
var state__17691__auto__ = (function (){var statearr_18571 = f__17690__auto__();
(statearr_18571[(6)] = c__17689__auto__);

return statearr_18571;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__17691__auto__);
}));

return c__17689__auto__;
});
/**
 * async/reduces a channel with a transformation (xform f).
 *   Returns a channel containing the result.  ch must close before
 *   transduce produces a result.
 */
cljs.core.async.transduce = (function cljs$core$async$transduce(xform,f,init,ch){
var f__$1 = (xform.cljs$core$IFn$_invoke$arity$1 ? xform.cljs$core$IFn$_invoke$arity$1(f) : xform.call(null, f));
var c__17689__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__17690__auto__ = (function (){var switch__17587__auto__ = (function (state_18580){
var state_val_18581 = (state_18580[(1)]);
if((state_val_18581 === (1))){
var inst_18575 = cljs.core.async.reduce(f__$1,init,ch);
var state_18580__$1 = state_18580;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_18580__$1,(2),inst_18575);
} else {
if((state_val_18581 === (2))){
var inst_18577 = (state_18580[(2)]);
var inst_18578 = (f__$1.cljs$core$IFn$_invoke$arity$1 ? f__$1.cljs$core$IFn$_invoke$arity$1(inst_18577) : f__$1.call(null, inst_18577));
var state_18580__$1 = state_18580;
return cljs.core.async.impl.ioc_helpers.return_chan(state_18580__$1,inst_18578);
} else {
return null;
}
}
});
return (function() {
var cljs$core$async$transduce_$_state_machine__17588__auto__ = null;
var cljs$core$async$transduce_$_state_machine__17588__auto____0 = (function (){
var statearr_18583 = [null,null,null,null,null,null,null];
(statearr_18583[(0)] = cljs$core$async$transduce_$_state_machine__17588__auto__);

(statearr_18583[(1)] = (1));

return statearr_18583;
});
var cljs$core$async$transduce_$_state_machine__17588__auto____1 = (function (state_18580){
while(true){
var ret_value__17589__auto__ = (function (){try{while(true){
var result__17590__auto__ = switch__17587__auto__(state_18580);
if(cljs.core.keyword_identical_QMARK_(result__17590__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__17590__auto__;
}
break;
}
}catch (e18585){var ex__17591__auto__ = e18585;
var statearr_18586_20948 = state_18580;
(statearr_18586_20948[(2)] = ex__17591__auto__);


if(cljs.core.seq((state_18580[(4)]))){
var statearr_18587_20949 = state_18580;
(statearr_18587_20949[(1)] = cljs.core.first((state_18580[(4)])));

} else {
throw ex__17591__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__17589__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__20950 = state_18580;
state_18580 = G__20950;
continue;
} else {
return ret_value__17589__auto__;
}
break;
}
});
cljs$core$async$transduce_$_state_machine__17588__auto__ = function(state_18580){
switch(arguments.length){
case 0:
return cljs$core$async$transduce_$_state_machine__17588__auto____0.call(this);
case 1:
return cljs$core$async$transduce_$_state_machine__17588__auto____1.call(this,state_18580);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$transduce_$_state_machine__17588__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$transduce_$_state_machine__17588__auto____0;
cljs$core$async$transduce_$_state_machine__17588__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$transduce_$_state_machine__17588__auto____1;
return cljs$core$async$transduce_$_state_machine__17588__auto__;
})()
})();
var state__17691__auto__ = (function (){var statearr_18588 = f__17690__auto__();
(statearr_18588[(6)] = c__17689__auto__);

return statearr_18588;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__17691__auto__);
}));

return c__17689__auto__;
});
/**
 * Puts the contents of coll into the supplied channel.
 * 
 *   By default the channel will be closed after the items are copied,
 *   but can be determined by the close? parameter.
 * 
 *   Returns a channel which will close after the items are copied.
 */
cljs.core.async.onto_chan_BANG_ = (function cljs$core$async$onto_chan_BANG_(var_args){
var G__18590 = arguments.length;
switch (G__18590) {
case 2:
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$2 = (function (ch,coll){
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3(ch,coll,true);
}));

(cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3 = (function (ch,coll,close_QMARK_){
var c__17689__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__17690__auto__ = (function (){var switch__17587__auto__ = (function (state_18615){
var state_val_18616 = (state_18615[(1)]);
if((state_val_18616 === (7))){
var inst_18597 = (state_18615[(2)]);
var state_18615__$1 = state_18615;
var statearr_18619_20952 = state_18615__$1;
(statearr_18619_20952[(2)] = inst_18597);

(statearr_18619_20952[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18616 === (1))){
var inst_18591 = cljs.core.seq(coll);
var inst_18592 = inst_18591;
var state_18615__$1 = (function (){var statearr_18620 = state_18615;
(statearr_18620[(7)] = inst_18592);

return statearr_18620;
})();
var statearr_18621_20953 = state_18615__$1;
(statearr_18621_20953[(2)] = null);

(statearr_18621_20953[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18616 === (4))){
var inst_18592 = (state_18615[(7)]);
var inst_18595 = cljs.core.first(inst_18592);
var state_18615__$1 = state_18615;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_18615__$1,(7),ch,inst_18595);
} else {
if((state_val_18616 === (13))){
var inst_18609 = (state_18615[(2)]);
var state_18615__$1 = state_18615;
var statearr_18622_20957 = state_18615__$1;
(statearr_18622_20957[(2)] = inst_18609);

(statearr_18622_20957[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18616 === (6))){
var inst_18600 = (state_18615[(2)]);
var state_18615__$1 = state_18615;
if(cljs.core.truth_(inst_18600)){
var statearr_18623_20958 = state_18615__$1;
(statearr_18623_20958[(1)] = (8));

} else {
var statearr_18624_20959 = state_18615__$1;
(statearr_18624_20959[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18616 === (3))){
var inst_18613 = (state_18615[(2)]);
var state_18615__$1 = state_18615;
return cljs.core.async.impl.ioc_helpers.return_chan(state_18615__$1,inst_18613);
} else {
if((state_val_18616 === (12))){
var state_18615__$1 = state_18615;
var statearr_18625_20960 = state_18615__$1;
(statearr_18625_20960[(2)] = null);

(statearr_18625_20960[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18616 === (2))){
var inst_18592 = (state_18615[(7)]);
var state_18615__$1 = state_18615;
if(cljs.core.truth_(inst_18592)){
var statearr_18628_20961 = state_18615__$1;
(statearr_18628_20961[(1)] = (4));

} else {
var statearr_18630_20962 = state_18615__$1;
(statearr_18630_20962[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18616 === (11))){
var inst_18606 = cljs.core.async.close_BANG_(ch);
var state_18615__$1 = state_18615;
var statearr_18631_20963 = state_18615__$1;
(statearr_18631_20963[(2)] = inst_18606);

(statearr_18631_20963[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18616 === (9))){
var state_18615__$1 = state_18615;
if(cljs.core.truth_(close_QMARK_)){
var statearr_18643_20964 = state_18615__$1;
(statearr_18643_20964[(1)] = (11));

} else {
var statearr_18646_20969 = state_18615__$1;
(statearr_18646_20969[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18616 === (5))){
var inst_18592 = (state_18615[(7)]);
var state_18615__$1 = state_18615;
var statearr_18649_20970 = state_18615__$1;
(statearr_18649_20970[(2)] = inst_18592);

(statearr_18649_20970[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18616 === (10))){
var inst_18611 = (state_18615[(2)]);
var state_18615__$1 = state_18615;
var statearr_18650_20972 = state_18615__$1;
(statearr_18650_20972[(2)] = inst_18611);

(statearr_18650_20972[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18616 === (8))){
var inst_18592 = (state_18615[(7)]);
var inst_18602 = cljs.core.next(inst_18592);
var inst_18592__$1 = inst_18602;
var state_18615__$1 = (function (){var statearr_18654 = state_18615;
(statearr_18654[(7)] = inst_18592__$1);

return statearr_18654;
})();
var statearr_18655_20973 = state_18615__$1;
(statearr_18655_20973[(2)] = null);

(statearr_18655_20973[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__17588__auto__ = null;
var cljs$core$async$state_machine__17588__auto____0 = (function (){
var statearr_18666 = [null,null,null,null,null,null,null,null];
(statearr_18666[(0)] = cljs$core$async$state_machine__17588__auto__);

(statearr_18666[(1)] = (1));

return statearr_18666;
});
var cljs$core$async$state_machine__17588__auto____1 = (function (state_18615){
while(true){
var ret_value__17589__auto__ = (function (){try{while(true){
var result__17590__auto__ = switch__17587__auto__(state_18615);
if(cljs.core.keyword_identical_QMARK_(result__17590__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__17590__auto__;
}
break;
}
}catch (e18669){var ex__17591__auto__ = e18669;
var statearr_18680_20974 = state_18615;
(statearr_18680_20974[(2)] = ex__17591__auto__);


if(cljs.core.seq((state_18615[(4)]))){
var statearr_18684_20975 = state_18615;
(statearr_18684_20975[(1)] = cljs.core.first((state_18615[(4)])));

} else {
throw ex__17591__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__17589__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__20976 = state_18615;
state_18615 = G__20976;
continue;
} else {
return ret_value__17589__auto__;
}
break;
}
});
cljs$core$async$state_machine__17588__auto__ = function(state_18615){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__17588__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__17588__auto____1.call(this,state_18615);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__17588__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__17588__auto____0;
cljs$core$async$state_machine__17588__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__17588__auto____1;
return cljs$core$async$state_machine__17588__auto__;
})()
})();
var state__17691__auto__ = (function (){var statearr_18686 = f__17690__auto__();
(statearr_18686[(6)] = c__17689__auto__);

return statearr_18686;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__17691__auto__);
}));

return c__17689__auto__;
}));

(cljs.core.async.onto_chan_BANG_.cljs$lang$maxFixedArity = 3);

/**
 * Creates and returns a channel which contains the contents of coll,
 *   closing when exhausted.
 */
cljs.core.async.to_chan_BANG_ = (function cljs$core$async$to_chan_BANG_(coll){
var ch = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(cljs.core.bounded_count((100),coll));
cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$2(ch,coll);

return ch;
});
/**
 * Deprecated - use onto-chan!
 */
cljs.core.async.onto_chan = (function cljs$core$async$onto_chan(var_args){
var G__18696 = arguments.length;
switch (G__18696) {
case 2:
return cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$2 = (function (ch,coll){
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3(ch,coll,true);
}));

(cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$3 = (function (ch,coll,close_QMARK_){
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3(ch,coll,close_QMARK_);
}));

(cljs.core.async.onto_chan.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - use to-chan!
 */
cljs.core.async.to_chan = (function cljs$core$async$to_chan(coll){
return cljs.core.async.to_chan_BANG_(coll);
});

/**
 * @interface
 */
cljs.core.async.Mux = function(){};

var cljs$core$async$Mux$muxch_STAR_$dyn_20985 = (function (_){
var x__5350__auto__ = (((_ == null))?null:_);
var m__5351__auto__ = (cljs.core.async.muxch_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$1(_) : m__5351__auto__.call(null, _));
} else {
var m__5349__auto__ = (cljs.core.async.muxch_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$1(_) : m__5349__auto__.call(null, _));
} else {
throw cljs.core.missing_protocol("Mux.muxch*",_);
}
}
});
cljs.core.async.muxch_STAR_ = (function cljs$core$async$muxch_STAR_(_){
if((((!((_ == null)))) && ((!((_.cljs$core$async$Mux$muxch_STAR_$arity$1 == null)))))){
return _.cljs$core$async$Mux$muxch_STAR_$arity$1(_);
} else {
return cljs$core$async$Mux$muxch_STAR_$dyn_20985(_);
}
});


/**
 * @interface
 */
cljs.core.async.Mult = function(){};

var cljs$core$async$Mult$tap_STAR_$dyn_20986 = (function (m,ch,close_QMARK_){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.tap_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$3(m,ch,close_QMARK_) : m__5351__auto__.call(null, m,ch,close_QMARK_));
} else {
var m__5349__auto__ = (cljs.core.async.tap_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$3(m,ch,close_QMARK_) : m__5349__auto__.call(null, m,ch,close_QMARK_));
} else {
throw cljs.core.missing_protocol("Mult.tap*",m);
}
}
});
cljs.core.async.tap_STAR_ = (function cljs$core$async$tap_STAR_(m,ch,close_QMARK_){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mult$tap_STAR_$arity$3 == null)))))){
return m.cljs$core$async$Mult$tap_STAR_$arity$3(m,ch,close_QMARK_);
} else {
return cljs$core$async$Mult$tap_STAR_$dyn_20986(m,ch,close_QMARK_);
}
});

var cljs$core$async$Mult$untap_STAR_$dyn_20996 = (function (m,ch){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.untap_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5351__auto__.call(null, m,ch));
} else {
var m__5349__auto__ = (cljs.core.async.untap_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5349__auto__.call(null, m,ch));
} else {
throw cljs.core.missing_protocol("Mult.untap*",m);
}
}
});
cljs.core.async.untap_STAR_ = (function cljs$core$async$untap_STAR_(m,ch){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mult$untap_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mult$untap_STAR_$arity$2(m,ch);
} else {
return cljs$core$async$Mult$untap_STAR_$dyn_20996(m,ch);
}
});

var cljs$core$async$Mult$untap_all_STAR_$dyn_20997 = (function (m){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.untap_all_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5351__auto__.call(null, m));
} else {
var m__5349__auto__ = (cljs.core.async.untap_all_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5349__auto__.call(null, m));
} else {
throw cljs.core.missing_protocol("Mult.untap-all*",m);
}
}
});
cljs.core.async.untap_all_STAR_ = (function cljs$core$async$untap_all_STAR_(m){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mult$untap_all_STAR_$arity$1 == null)))))){
return m.cljs$core$async$Mult$untap_all_STAR_$arity$1(m);
} else {
return cljs$core$async$Mult$untap_all_STAR_$dyn_20997(m);
}
});


/**
* @constructor
 * @implements {cljs.core.async.Mult}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.async.Mux}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async18749 = (function (ch,cs,meta18750){
this.ch = ch;
this.cs = cs;
this.meta18750 = meta18750;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async18749.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_18751,meta18750__$1){
var self__ = this;
var _18751__$1 = this;
return (new cljs.core.async.t_cljs$core$async18749(self__.ch,self__.cs,meta18750__$1));
}));

(cljs.core.async.t_cljs$core$async18749.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_18751){
var self__ = this;
var _18751__$1 = this;
return self__.meta18750;
}));

(cljs.core.async.t_cljs$core$async18749.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async18749.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.ch;
}));

(cljs.core.async.t_cljs$core$async18749.prototype.cljs$core$async$Mult$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async18749.prototype.cljs$core$async$Mult$tap_STAR_$arity$3 = (function (_,ch__$1,close_QMARK_){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(self__.cs,cljs.core.assoc,ch__$1,close_QMARK_);

return null;
}));

(cljs.core.async.t_cljs$core$async18749.prototype.cljs$core$async$Mult$untap_STAR_$arity$2 = (function (_,ch__$1){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cs,cljs.core.dissoc,ch__$1);

return null;
}));

(cljs.core.async.t_cljs$core$async18749.prototype.cljs$core$async$Mult$untap_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_(self__.cs,cljs.core.PersistentArrayMap.EMPTY);

return null;
}));

(cljs.core.async.t_cljs$core$async18749.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"cs","cs",-117024463,null),new cljs.core.Symbol(null,"meta18750","meta18750",-383414671,null)], null);
}));

(cljs.core.async.t_cljs$core$async18749.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async18749.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async18749");

(cljs.core.async.t_cljs$core$async18749.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async18749");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async18749.
 */
cljs.core.async.__GT_t_cljs$core$async18749 = (function cljs$core$async$__GT_t_cljs$core$async18749(ch,cs,meta18750){
return (new cljs.core.async.t_cljs$core$async18749(ch,cs,meta18750));
});


/**
 * Creates and returns a mult(iple) of the supplied channel. Channels
 *   containing copies of the channel can be created with 'tap', and
 *   detached with 'untap'.
 * 
 *   Each item is distributed to all taps in parallel and synchronously,
 *   i.e. each tap must accept before the next item is distributed. Use
 *   buffering/windowing to prevent slow taps from holding up the mult.
 * 
 *   Items received when there are no taps get dropped.
 * 
 *   If a tap puts to a closed channel, it will be removed from the mult.
 */
cljs.core.async.mult = (function cljs$core$async$mult(ch){
var cs = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var m = (new cljs.core.async.t_cljs$core$async18749(ch,cs,cljs.core.PersistentArrayMap.EMPTY));
var dchan = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
var dctr = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var done = (function (_){
if((cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(dctr,cljs.core.dec) === (0))){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(dchan,true);
} else {
return null;
}
});
var c__17689__auto___21002 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__17690__auto__ = (function (){var switch__17587__auto__ = (function (state_18899){
var state_val_18900 = (state_18899[(1)]);
if((state_val_18900 === (7))){
var inst_18895 = (state_18899[(2)]);
var state_18899__$1 = state_18899;
var statearr_18904_21003 = state_18899__$1;
(statearr_18904_21003[(2)] = inst_18895);

(statearr_18904_21003[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18900 === (20))){
var inst_18796 = (state_18899[(7)]);
var inst_18811 = cljs.core.first(inst_18796);
var inst_18812 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_18811,(0),null);
var inst_18813 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_18811,(1),null);
var state_18899__$1 = (function (){var statearr_18906 = state_18899;
(statearr_18906[(8)] = inst_18812);

return statearr_18906;
})();
if(cljs.core.truth_(inst_18813)){
var statearr_18909_21005 = state_18899__$1;
(statearr_18909_21005[(1)] = (22));

} else {
var statearr_18911_21006 = state_18899__$1;
(statearr_18911_21006[(1)] = (23));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18900 === (27))){
var inst_18848 = (state_18899[(9)]);
var inst_18841 = (state_18899[(10)]);
var inst_18762 = (state_18899[(11)]);
var inst_18843 = (state_18899[(12)]);
var inst_18848__$1 = cljs.core._nth(inst_18841,inst_18843);
var inst_18849 = cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3(inst_18848__$1,inst_18762,done);
var state_18899__$1 = (function (){var statearr_18917 = state_18899;
(statearr_18917[(9)] = inst_18848__$1);

return statearr_18917;
})();
if(cljs.core.truth_(inst_18849)){
var statearr_18918_21008 = state_18899__$1;
(statearr_18918_21008[(1)] = (30));

} else {
var statearr_18919_21009 = state_18899__$1;
(statearr_18919_21009[(1)] = (31));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18900 === (1))){
var state_18899__$1 = state_18899;
var statearr_18923_21011 = state_18899__$1;
(statearr_18923_21011[(2)] = null);

(statearr_18923_21011[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18900 === (24))){
var inst_18796 = (state_18899[(7)]);
var inst_18818 = (state_18899[(2)]);
var inst_18819 = cljs.core.next(inst_18796);
var inst_18774 = inst_18819;
var inst_18775 = null;
var inst_18776 = (0);
var inst_18777 = (0);
var state_18899__$1 = (function (){var statearr_18925 = state_18899;
(statearr_18925[(13)] = inst_18774);

(statearr_18925[(14)] = inst_18777);

(statearr_18925[(15)] = inst_18776);

(statearr_18925[(16)] = inst_18818);

(statearr_18925[(17)] = inst_18775);

return statearr_18925;
})();
var statearr_18926_21015 = state_18899__$1;
(statearr_18926_21015[(2)] = null);

(statearr_18926_21015[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18900 === (39))){
var state_18899__$1 = state_18899;
var statearr_18934_21016 = state_18899__$1;
(statearr_18934_21016[(2)] = null);

(statearr_18934_21016[(1)] = (41));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18900 === (4))){
var inst_18762 = (state_18899[(11)]);
var inst_18762__$1 = (state_18899[(2)]);
var inst_18766 = (inst_18762__$1 == null);
var state_18899__$1 = (function (){var statearr_18941 = state_18899;
(statearr_18941[(11)] = inst_18762__$1);

return statearr_18941;
})();
if(cljs.core.truth_(inst_18766)){
var statearr_18943_21021 = state_18899__$1;
(statearr_18943_21021[(1)] = (5));

} else {
var statearr_18944_21022 = state_18899__$1;
(statearr_18944_21022[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18900 === (15))){
var inst_18774 = (state_18899[(13)]);
var inst_18777 = (state_18899[(14)]);
var inst_18776 = (state_18899[(15)]);
var inst_18775 = (state_18899[(17)]);
var inst_18792 = (state_18899[(2)]);
var inst_18793 = (inst_18777 + (1));
var tmp18930 = inst_18774;
var tmp18931 = inst_18776;
var tmp18932 = inst_18775;
var inst_18774__$1 = tmp18930;
var inst_18775__$1 = tmp18932;
var inst_18776__$1 = tmp18931;
var inst_18777__$1 = inst_18793;
var state_18899__$1 = (function (){var statearr_18946 = state_18899;
(statearr_18946[(13)] = inst_18774__$1);

(statearr_18946[(14)] = inst_18777__$1);

(statearr_18946[(15)] = inst_18776__$1);

(statearr_18946[(18)] = inst_18792);

(statearr_18946[(17)] = inst_18775__$1);

return statearr_18946;
})();
var statearr_18947_21023 = state_18899__$1;
(statearr_18947_21023[(2)] = null);

(statearr_18947_21023[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18900 === (21))){
var inst_18822 = (state_18899[(2)]);
var state_18899__$1 = state_18899;
var statearr_18951_21024 = state_18899__$1;
(statearr_18951_21024[(2)] = inst_18822);

(statearr_18951_21024[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18900 === (31))){
var inst_18848 = (state_18899[(9)]);
var inst_18852 = m.cljs$core$async$Mult$untap_STAR_$arity$2(null, inst_18848);
var state_18899__$1 = state_18899;
var statearr_18955_21025 = state_18899__$1;
(statearr_18955_21025[(2)] = inst_18852);

(statearr_18955_21025[(1)] = (32));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18900 === (32))){
var inst_18842 = (state_18899[(19)]);
var inst_18840 = (state_18899[(20)]);
var inst_18841 = (state_18899[(10)]);
var inst_18843 = (state_18899[(12)]);
var inst_18854 = (state_18899[(2)]);
var inst_18855 = (inst_18843 + (1));
var tmp18948 = inst_18842;
var tmp18949 = inst_18840;
var tmp18950 = inst_18841;
var inst_18840__$1 = tmp18949;
var inst_18841__$1 = tmp18950;
var inst_18842__$1 = tmp18948;
var inst_18843__$1 = inst_18855;
var state_18899__$1 = (function (){var statearr_18961 = state_18899;
(statearr_18961[(19)] = inst_18842__$1);

(statearr_18961[(21)] = inst_18854);

(statearr_18961[(20)] = inst_18840__$1);

(statearr_18961[(10)] = inst_18841__$1);

(statearr_18961[(12)] = inst_18843__$1);

return statearr_18961;
})();
var statearr_18962_21033 = state_18899__$1;
(statearr_18962_21033[(2)] = null);

(statearr_18962_21033[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18900 === (40))){
var inst_18868 = (state_18899[(22)]);
var inst_18872 = m.cljs$core$async$Mult$untap_STAR_$arity$2(null, inst_18868);
var state_18899__$1 = state_18899;
var statearr_18966_21034 = state_18899__$1;
(statearr_18966_21034[(2)] = inst_18872);

(statearr_18966_21034[(1)] = (41));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18900 === (33))){
var inst_18859 = (state_18899[(23)]);
var inst_18861 = cljs.core.chunked_seq_QMARK_(inst_18859);
var state_18899__$1 = state_18899;
if(inst_18861){
var statearr_18979_21035 = state_18899__$1;
(statearr_18979_21035[(1)] = (36));

} else {
var statearr_18981_21036 = state_18899__$1;
(statearr_18981_21036[(1)] = (37));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18900 === (13))){
var inst_18786 = (state_18899[(24)]);
var inst_18789 = cljs.core.async.close_BANG_(inst_18786);
var state_18899__$1 = state_18899;
var statearr_18994_21037 = state_18899__$1;
(statearr_18994_21037[(2)] = inst_18789);

(statearr_18994_21037[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18900 === (22))){
var inst_18812 = (state_18899[(8)]);
var inst_18815 = cljs.core.async.close_BANG_(inst_18812);
var state_18899__$1 = state_18899;
var statearr_19005_21038 = state_18899__$1;
(statearr_19005_21038[(2)] = inst_18815);

(statearr_19005_21038[(1)] = (24));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18900 === (36))){
var inst_18859 = (state_18899[(23)]);
var inst_18863 = cljs.core.chunk_first(inst_18859);
var inst_18864 = cljs.core.chunk_rest(inst_18859);
var inst_18865 = cljs.core.count(inst_18863);
var inst_18840 = inst_18864;
var inst_18841 = inst_18863;
var inst_18842 = inst_18865;
var inst_18843 = (0);
var state_18899__$1 = (function (){var statearr_19011 = state_18899;
(statearr_19011[(19)] = inst_18842);

(statearr_19011[(20)] = inst_18840);

(statearr_19011[(10)] = inst_18841);

(statearr_19011[(12)] = inst_18843);

return statearr_19011;
})();
var statearr_19020_21039 = state_18899__$1;
(statearr_19020_21039[(2)] = null);

(statearr_19020_21039[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18900 === (41))){
var inst_18859 = (state_18899[(23)]);
var inst_18874 = (state_18899[(2)]);
var inst_18875 = cljs.core.next(inst_18859);
var inst_18840 = inst_18875;
var inst_18841 = null;
var inst_18842 = (0);
var inst_18843 = (0);
var state_18899__$1 = (function (){var statearr_19026 = state_18899;
(statearr_19026[(19)] = inst_18842);

(statearr_19026[(25)] = inst_18874);

(statearr_19026[(20)] = inst_18840);

(statearr_19026[(10)] = inst_18841);

(statearr_19026[(12)] = inst_18843);

return statearr_19026;
})();
var statearr_19027_21044 = state_18899__$1;
(statearr_19027_21044[(2)] = null);

(statearr_19027_21044[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18900 === (43))){
var state_18899__$1 = state_18899;
var statearr_19028_21045 = state_18899__$1;
(statearr_19028_21045[(2)] = null);

(statearr_19028_21045[(1)] = (44));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18900 === (29))){
var inst_18883 = (state_18899[(2)]);
var state_18899__$1 = state_18899;
var statearr_19033_21046 = state_18899__$1;
(statearr_19033_21046[(2)] = inst_18883);

(statearr_19033_21046[(1)] = (26));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18900 === (44))){
var inst_18892 = (state_18899[(2)]);
var state_18899__$1 = (function (){var statearr_19034 = state_18899;
(statearr_19034[(26)] = inst_18892);

return statearr_19034;
})();
var statearr_19035_21047 = state_18899__$1;
(statearr_19035_21047[(2)] = null);

(statearr_19035_21047[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18900 === (6))){
var inst_18832 = (state_18899[(27)]);
var inst_18831 = cljs.core.deref(cs);
var inst_18832__$1 = cljs.core.keys(inst_18831);
var inst_18833 = cljs.core.count(inst_18832__$1);
var inst_18834 = cljs.core.reset_BANG_(dctr,inst_18833);
var inst_18839 = cljs.core.seq(inst_18832__$1);
var inst_18840 = inst_18839;
var inst_18841 = null;
var inst_18842 = (0);
var inst_18843 = (0);
var state_18899__$1 = (function (){var statearr_19042 = state_18899;
(statearr_19042[(28)] = inst_18834);

(statearr_19042[(19)] = inst_18842);

(statearr_19042[(20)] = inst_18840);

(statearr_19042[(10)] = inst_18841);

(statearr_19042[(27)] = inst_18832__$1);

(statearr_19042[(12)] = inst_18843);

return statearr_19042;
})();
var statearr_19043_21052 = state_18899__$1;
(statearr_19043_21052[(2)] = null);

(statearr_19043_21052[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18900 === (28))){
var inst_18859 = (state_18899[(23)]);
var inst_18840 = (state_18899[(20)]);
var inst_18859__$1 = cljs.core.seq(inst_18840);
var state_18899__$1 = (function (){var statearr_19044 = state_18899;
(statearr_19044[(23)] = inst_18859__$1);

return statearr_19044;
})();
if(inst_18859__$1){
var statearr_19045_21055 = state_18899__$1;
(statearr_19045_21055[(1)] = (33));

} else {
var statearr_19046_21056 = state_18899__$1;
(statearr_19046_21056[(1)] = (34));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18900 === (25))){
var inst_18842 = (state_18899[(19)]);
var inst_18843 = (state_18899[(12)]);
var inst_18845 = (inst_18843 < inst_18842);
var inst_18846 = inst_18845;
var state_18899__$1 = state_18899;
if(cljs.core.truth_(inst_18846)){
var statearr_19048_21057 = state_18899__$1;
(statearr_19048_21057[(1)] = (27));

} else {
var statearr_19049_21060 = state_18899__$1;
(statearr_19049_21060[(1)] = (28));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18900 === (34))){
var state_18899__$1 = state_18899;
var statearr_19057_21062 = state_18899__$1;
(statearr_19057_21062[(2)] = null);

(statearr_19057_21062[(1)] = (35));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18900 === (17))){
var state_18899__$1 = state_18899;
var statearr_19059_21063 = state_18899__$1;
(statearr_19059_21063[(2)] = null);

(statearr_19059_21063[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18900 === (3))){
var inst_18897 = (state_18899[(2)]);
var state_18899__$1 = state_18899;
return cljs.core.async.impl.ioc_helpers.return_chan(state_18899__$1,inst_18897);
} else {
if((state_val_18900 === (12))){
var inst_18827 = (state_18899[(2)]);
var state_18899__$1 = state_18899;
var statearr_19064_21064 = state_18899__$1;
(statearr_19064_21064[(2)] = inst_18827);

(statearr_19064_21064[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18900 === (2))){
var state_18899__$1 = state_18899;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_18899__$1,(4),ch);
} else {
if((state_val_18900 === (23))){
var state_18899__$1 = state_18899;
var statearr_19065_21065 = state_18899__$1;
(statearr_19065_21065[(2)] = null);

(statearr_19065_21065[(1)] = (24));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18900 === (35))){
var inst_18881 = (state_18899[(2)]);
var state_18899__$1 = state_18899;
var statearr_19066_21066 = state_18899__$1;
(statearr_19066_21066[(2)] = inst_18881);

(statearr_19066_21066[(1)] = (29));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18900 === (19))){
var inst_18796 = (state_18899[(7)]);
var inst_18800 = cljs.core.chunk_first(inst_18796);
var inst_18802 = cljs.core.chunk_rest(inst_18796);
var inst_18804 = cljs.core.count(inst_18800);
var inst_18774 = inst_18802;
var inst_18775 = inst_18800;
var inst_18776 = inst_18804;
var inst_18777 = (0);
var state_18899__$1 = (function (){var statearr_19068 = state_18899;
(statearr_19068[(13)] = inst_18774);

(statearr_19068[(14)] = inst_18777);

(statearr_19068[(15)] = inst_18776);

(statearr_19068[(17)] = inst_18775);

return statearr_19068;
})();
var statearr_19069_21067 = state_18899__$1;
(statearr_19069_21067[(2)] = null);

(statearr_19069_21067[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18900 === (11))){
var inst_18774 = (state_18899[(13)]);
var inst_18796 = (state_18899[(7)]);
var inst_18796__$1 = cljs.core.seq(inst_18774);
var state_18899__$1 = (function (){var statearr_19070 = state_18899;
(statearr_19070[(7)] = inst_18796__$1);

return statearr_19070;
})();
if(inst_18796__$1){
var statearr_19071_21068 = state_18899__$1;
(statearr_19071_21068[(1)] = (16));

} else {
var statearr_19075_21069 = state_18899__$1;
(statearr_19075_21069[(1)] = (17));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18900 === (9))){
var inst_18829 = (state_18899[(2)]);
var state_18899__$1 = state_18899;
var statearr_19076_21070 = state_18899__$1;
(statearr_19076_21070[(2)] = inst_18829);

(statearr_19076_21070[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18900 === (5))){
var inst_18772 = cljs.core.deref(cs);
var inst_18773 = cljs.core.seq(inst_18772);
var inst_18774 = inst_18773;
var inst_18775 = null;
var inst_18776 = (0);
var inst_18777 = (0);
var state_18899__$1 = (function (){var statearr_19077 = state_18899;
(statearr_19077[(13)] = inst_18774);

(statearr_19077[(14)] = inst_18777);

(statearr_19077[(15)] = inst_18776);

(statearr_19077[(17)] = inst_18775);

return statearr_19077;
})();
var statearr_19078_21071 = state_18899__$1;
(statearr_19078_21071[(2)] = null);

(statearr_19078_21071[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18900 === (14))){
var state_18899__$1 = state_18899;
var statearr_19081_21073 = state_18899__$1;
(statearr_19081_21073[(2)] = null);

(statearr_19081_21073[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18900 === (45))){
var inst_18889 = (state_18899[(2)]);
var state_18899__$1 = state_18899;
var statearr_19082_21074 = state_18899__$1;
(statearr_19082_21074[(2)] = inst_18889);

(statearr_19082_21074[(1)] = (44));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18900 === (26))){
var inst_18832 = (state_18899[(27)]);
var inst_18885 = (state_18899[(2)]);
var inst_18886 = cljs.core.seq(inst_18832);
var state_18899__$1 = (function (){var statearr_19083 = state_18899;
(statearr_19083[(29)] = inst_18885);

return statearr_19083;
})();
if(inst_18886){
var statearr_19084_21080 = state_18899__$1;
(statearr_19084_21080[(1)] = (42));

} else {
var statearr_19085_21081 = state_18899__$1;
(statearr_19085_21081[(1)] = (43));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18900 === (16))){
var inst_18796 = (state_18899[(7)]);
var inst_18798 = cljs.core.chunked_seq_QMARK_(inst_18796);
var state_18899__$1 = state_18899;
if(inst_18798){
var statearr_19086_21083 = state_18899__$1;
(statearr_19086_21083[(1)] = (19));

} else {
var statearr_19087_21090 = state_18899__$1;
(statearr_19087_21090[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18900 === (38))){
var inst_18878 = (state_18899[(2)]);
var state_18899__$1 = state_18899;
var statearr_19088_21091 = state_18899__$1;
(statearr_19088_21091[(2)] = inst_18878);

(statearr_19088_21091[(1)] = (35));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18900 === (30))){
var state_18899__$1 = state_18899;
var statearr_19099_21092 = state_18899__$1;
(statearr_19099_21092[(2)] = null);

(statearr_19099_21092[(1)] = (32));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18900 === (10))){
var inst_18777 = (state_18899[(14)]);
var inst_18775 = (state_18899[(17)]);
var inst_18785 = cljs.core._nth(inst_18775,inst_18777);
var inst_18786 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_18785,(0),null);
var inst_18787 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_18785,(1),null);
var state_18899__$1 = (function (){var statearr_19104 = state_18899;
(statearr_19104[(24)] = inst_18786);

return statearr_19104;
})();
if(cljs.core.truth_(inst_18787)){
var statearr_19105_21100 = state_18899__$1;
(statearr_19105_21100[(1)] = (13));

} else {
var statearr_19106_21101 = state_18899__$1;
(statearr_19106_21101[(1)] = (14));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18900 === (18))){
var inst_18825 = (state_18899[(2)]);
var state_18899__$1 = state_18899;
var statearr_19107_21103 = state_18899__$1;
(statearr_19107_21103[(2)] = inst_18825);

(statearr_19107_21103[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18900 === (42))){
var state_18899__$1 = state_18899;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_18899__$1,(45),dchan);
} else {
if((state_val_18900 === (37))){
var inst_18859 = (state_18899[(23)]);
var inst_18868 = (state_18899[(22)]);
var inst_18762 = (state_18899[(11)]);
var inst_18868__$1 = cljs.core.first(inst_18859);
var inst_18869 = cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3(inst_18868__$1,inst_18762,done);
var state_18899__$1 = (function (){var statearr_19112 = state_18899;
(statearr_19112[(22)] = inst_18868__$1);

return statearr_19112;
})();
if(cljs.core.truth_(inst_18869)){
var statearr_19114_21104 = state_18899__$1;
(statearr_19114_21104[(1)] = (39));

} else {
var statearr_19115_21105 = state_18899__$1;
(statearr_19115_21105[(1)] = (40));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18900 === (8))){
var inst_18777 = (state_18899[(14)]);
var inst_18776 = (state_18899[(15)]);
var inst_18779 = (inst_18777 < inst_18776);
var inst_18780 = inst_18779;
var state_18899__$1 = state_18899;
if(cljs.core.truth_(inst_18780)){
var statearr_19116_21107 = state_18899__$1;
(statearr_19116_21107[(1)] = (10));

} else {
var statearr_19117_21108 = state_18899__$1;
(statearr_19117_21108[(1)] = (11));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$mult_$_state_machine__17588__auto__ = null;
var cljs$core$async$mult_$_state_machine__17588__auto____0 = (function (){
var statearr_19119 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_19119[(0)] = cljs$core$async$mult_$_state_machine__17588__auto__);

(statearr_19119[(1)] = (1));

return statearr_19119;
});
var cljs$core$async$mult_$_state_machine__17588__auto____1 = (function (state_18899){
while(true){
var ret_value__17589__auto__ = (function (){try{while(true){
var result__17590__auto__ = switch__17587__auto__(state_18899);
if(cljs.core.keyword_identical_QMARK_(result__17590__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__17590__auto__;
}
break;
}
}catch (e19123){var ex__17591__auto__ = e19123;
var statearr_19124_21112 = state_18899;
(statearr_19124_21112[(2)] = ex__17591__auto__);


if(cljs.core.seq((state_18899[(4)]))){
var statearr_19126_21113 = state_18899;
(statearr_19126_21113[(1)] = cljs.core.first((state_18899[(4)])));

} else {
throw ex__17591__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__17589__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__21120 = state_18899;
state_18899 = G__21120;
continue;
} else {
return ret_value__17589__auto__;
}
break;
}
});
cljs$core$async$mult_$_state_machine__17588__auto__ = function(state_18899){
switch(arguments.length){
case 0:
return cljs$core$async$mult_$_state_machine__17588__auto____0.call(this);
case 1:
return cljs$core$async$mult_$_state_machine__17588__auto____1.call(this,state_18899);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mult_$_state_machine__17588__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mult_$_state_machine__17588__auto____0;
cljs$core$async$mult_$_state_machine__17588__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mult_$_state_machine__17588__auto____1;
return cljs$core$async$mult_$_state_machine__17588__auto__;
})()
})();
var state__17691__auto__ = (function (){var statearr_19138 = f__17690__auto__();
(statearr_19138[(6)] = c__17689__auto___21002);

return statearr_19138;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__17691__auto__);
}));


return m;
});
/**
 * Copies the mult source onto the supplied channel.
 * 
 *   By default the channel will be closed when the source closes,
 *   but can be determined by the close? parameter.
 */
cljs.core.async.tap = (function cljs$core$async$tap(var_args){
var G__19141 = arguments.length;
switch (G__19141) {
case 2:
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.tap.cljs$core$IFn$_invoke$arity$2 = (function (mult,ch){
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3(mult,ch,true);
}));

(cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3 = (function (mult,ch,close_QMARK_){
cljs.core.async.tap_STAR_(mult,ch,close_QMARK_);

return ch;
}));

(cljs.core.async.tap.cljs$lang$maxFixedArity = 3);

/**
 * Disconnects a target channel from a mult
 */
cljs.core.async.untap = (function cljs$core$async$untap(mult,ch){
return cljs.core.async.untap_STAR_(mult,ch);
});
/**
 * Disconnects all target channels from a mult
 */
cljs.core.async.untap_all = (function cljs$core$async$untap_all(mult){
return cljs.core.async.untap_all_STAR_(mult);
});

/**
 * @interface
 */
cljs.core.async.Mix = function(){};

var cljs$core$async$Mix$admix_STAR_$dyn_21136 = (function (m,ch){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.admix_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5351__auto__.call(null, m,ch));
} else {
var m__5349__auto__ = (cljs.core.async.admix_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5349__auto__.call(null, m,ch));
} else {
throw cljs.core.missing_protocol("Mix.admix*",m);
}
}
});
cljs.core.async.admix_STAR_ = (function cljs$core$async$admix_STAR_(m,ch){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$admix_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$admix_STAR_$arity$2(m,ch);
} else {
return cljs$core$async$Mix$admix_STAR_$dyn_21136(m,ch);
}
});

var cljs$core$async$Mix$unmix_STAR_$dyn_21138 = (function (m,ch){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.unmix_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5351__auto__.call(null, m,ch));
} else {
var m__5349__auto__ = (cljs.core.async.unmix_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5349__auto__.call(null, m,ch));
} else {
throw cljs.core.missing_protocol("Mix.unmix*",m);
}
}
});
cljs.core.async.unmix_STAR_ = (function cljs$core$async$unmix_STAR_(m,ch){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$unmix_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$unmix_STAR_$arity$2(m,ch);
} else {
return cljs$core$async$Mix$unmix_STAR_$dyn_21138(m,ch);
}
});

var cljs$core$async$Mix$unmix_all_STAR_$dyn_21139 = (function (m){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.unmix_all_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5351__auto__.call(null, m));
} else {
var m__5349__auto__ = (cljs.core.async.unmix_all_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5349__auto__.call(null, m));
} else {
throw cljs.core.missing_protocol("Mix.unmix-all*",m);
}
}
});
cljs.core.async.unmix_all_STAR_ = (function cljs$core$async$unmix_all_STAR_(m){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$unmix_all_STAR_$arity$1 == null)))))){
return m.cljs$core$async$Mix$unmix_all_STAR_$arity$1(m);
} else {
return cljs$core$async$Mix$unmix_all_STAR_$dyn_21139(m);
}
});

var cljs$core$async$Mix$toggle_STAR_$dyn_21140 = (function (m,state_map){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.toggle_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$2(m,state_map) : m__5351__auto__.call(null, m,state_map));
} else {
var m__5349__auto__ = (cljs.core.async.toggle_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$2(m,state_map) : m__5349__auto__.call(null, m,state_map));
} else {
throw cljs.core.missing_protocol("Mix.toggle*",m);
}
}
});
cljs.core.async.toggle_STAR_ = (function cljs$core$async$toggle_STAR_(m,state_map){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$toggle_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$toggle_STAR_$arity$2(m,state_map);
} else {
return cljs$core$async$Mix$toggle_STAR_$dyn_21140(m,state_map);
}
});

var cljs$core$async$Mix$solo_mode_STAR_$dyn_21143 = (function (m,mode){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.solo_mode_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$2(m,mode) : m__5351__auto__.call(null, m,mode));
} else {
var m__5349__auto__ = (cljs.core.async.solo_mode_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$2(m,mode) : m__5349__auto__.call(null, m,mode));
} else {
throw cljs.core.missing_protocol("Mix.solo-mode*",m);
}
}
});
cljs.core.async.solo_mode_STAR_ = (function cljs$core$async$solo_mode_STAR_(m,mode){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$solo_mode_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$solo_mode_STAR_$arity$2(m,mode);
} else {
return cljs$core$async$Mix$solo_mode_STAR_$dyn_21143(m,mode);
}
});

cljs.core.async.ioc_alts_BANG_ = (function cljs$core$async$ioc_alts_BANG_(var_args){
var args__5732__auto__ = [];
var len__5726__auto___21145 = arguments.length;
var i__5727__auto___21146 = (0);
while(true){
if((i__5727__auto___21146 < len__5726__auto___21145)){
args__5732__auto__.push((arguments[i__5727__auto___21146]));

var G__21147 = (i__5727__auto___21146 + (1));
i__5727__auto___21146 = G__21147;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((3) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((3)),(0),null)):null);
return cljs.core.async.ioc_alts_BANG_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),argseq__5733__auto__);
});

(cljs.core.async.ioc_alts_BANG_.cljs$core$IFn$_invoke$arity$variadic = (function (state,cont_block,ports,p__19183){
var map__19184 = p__19183;
var map__19184__$1 = cljs.core.__destructure_map(map__19184);
var opts = map__19184__$1;
var statearr_19185_21156 = state;
(statearr_19185_21156[(1)] = cont_block);


var temp__5804__auto__ = cljs.core.async.do_alts((function (val){
var statearr_19186_21157 = state;
(statearr_19186_21157[(2)] = val);


return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state);
}),ports,opts);
if(cljs.core.truth_(temp__5804__auto__)){
var cb = temp__5804__auto__;
var statearr_19187_21165 = state;
(statearr_19187_21165[(2)] = cljs.core.deref(cb));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}));

(cljs.core.async.ioc_alts_BANG_.cljs$lang$maxFixedArity = (3));

/** @this {Function} */
(cljs.core.async.ioc_alts_BANG_.cljs$lang$applyTo = (function (seq19175){
var G__19176 = cljs.core.first(seq19175);
var seq19175__$1 = cljs.core.next(seq19175);
var G__19177 = cljs.core.first(seq19175__$1);
var seq19175__$2 = cljs.core.next(seq19175__$1);
var G__19178 = cljs.core.first(seq19175__$2);
var seq19175__$3 = cljs.core.next(seq19175__$2);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__19176,G__19177,G__19178,seq19175__$3);
}));


/**
* @constructor
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.async.Mix}
 * @implements {cljs.core.async.Mux}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async19218 = (function (change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta19219){
this.change = change;
this.solo_mode = solo_mode;
this.pick = pick;
this.cs = cs;
this.calc_state = calc_state;
this.out = out;
this.changed = changed;
this.solo_modes = solo_modes;
this.attrs = attrs;
this.meta19219 = meta19219;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async19218.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_19220,meta19219__$1){
var self__ = this;
var _19220__$1 = this;
return (new cljs.core.async.t_cljs$core$async19218(self__.change,self__.solo_mode,self__.pick,self__.cs,self__.calc_state,self__.out,self__.changed,self__.solo_modes,self__.attrs,meta19219__$1));
}));

(cljs.core.async.t_cljs$core$async19218.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_19220){
var self__ = this;
var _19220__$1 = this;
return self__.meta19219;
}));

(cljs.core.async.t_cljs$core$async19218.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async19218.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.out;
}));

(cljs.core.async.t_cljs$core$async19218.prototype.cljs$core$async$Mix$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async19218.prototype.cljs$core$async$Mix$admix_STAR_$arity$2 = (function (_,ch){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(self__.cs,cljs.core.assoc,ch,cljs.core.PersistentArrayMap.EMPTY);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null, ));
}));

(cljs.core.async.t_cljs$core$async19218.prototype.cljs$core$async$Mix$unmix_STAR_$arity$2 = (function (_,ch){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cs,cljs.core.dissoc,ch);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null, ));
}));

(cljs.core.async.t_cljs$core$async19218.prototype.cljs$core$async$Mix$unmix_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_(self__.cs,cljs.core.PersistentArrayMap.EMPTY);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null, ));
}));

(cljs.core.async.t_cljs$core$async19218.prototype.cljs$core$async$Mix$toggle_STAR_$arity$2 = (function (_,state_map){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cs,cljs.core.partial.cljs$core$IFn$_invoke$arity$2(cljs.core.merge_with,cljs.core.merge),state_map);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null, ));
}));

(cljs.core.async.t_cljs$core$async19218.prototype.cljs$core$async$Mix$solo_mode_STAR_$arity$2 = (function (_,mode){
var self__ = this;
var ___$1 = this;
if(cljs.core.truth_((self__.solo_modes.cljs$core$IFn$_invoke$arity$1 ? self__.solo_modes.cljs$core$IFn$_invoke$arity$1(mode) : self__.solo_modes.call(null, mode)))){
} else {
throw (new Error(["Assert failed: ",["mode must be one of: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(self__.solo_modes)].join(''),"\n","(solo-modes mode)"].join('')));
}

cljs.core.reset_BANG_(self__.solo_mode,mode);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null, ));
}));

(cljs.core.async.t_cljs$core$async19218.getBasis = (function (){
return new cljs.core.PersistentVector(null, 10, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"change","change",477485025,null),new cljs.core.Symbol(null,"solo-mode","solo-mode",2031788074,null),new cljs.core.Symbol(null,"pick","pick",1300068175,null),new cljs.core.Symbol(null,"cs","cs",-117024463,null),new cljs.core.Symbol(null,"calc-state","calc-state",-349968968,null),new cljs.core.Symbol(null,"out","out",729986010,null),new cljs.core.Symbol(null,"changed","changed",-2083710852,null),new cljs.core.Symbol(null,"solo-modes","solo-modes",882180540,null),new cljs.core.Symbol(null,"attrs","attrs",-450137186,null),new cljs.core.Symbol(null,"meta19219","meta19219",924206266,null)], null);
}));

(cljs.core.async.t_cljs$core$async19218.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async19218.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async19218");

(cljs.core.async.t_cljs$core$async19218.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async19218");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async19218.
 */
cljs.core.async.__GT_t_cljs$core$async19218 = (function cljs$core$async$__GT_t_cljs$core$async19218(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta19219){
return (new cljs.core.async.t_cljs$core$async19218(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta19219));
});


/**
 * Creates and returns a mix of one or more input channels which will
 *   be put on the supplied out channel. Input sources can be added to
 *   the mix with 'admix', and removed with 'unmix'. A mix supports
 *   soloing, muting and pausing multiple inputs atomically using
 *   'toggle', and can solo using either muting or pausing as determined
 *   by 'solo-mode'.
 * 
 *   Each channel can have zero or more boolean modes set via 'toggle':
 * 
 *   :solo - when true, only this (ond other soloed) channel(s) will appear
 *        in the mix output channel. :mute and :pause states of soloed
 *        channels are ignored. If solo-mode is :mute, non-soloed
 *        channels are muted, if :pause, non-soloed channels are
 *        paused.
 * 
 *   :mute - muted channels will have their contents consumed but not included in the mix
 *   :pause - paused channels will not have their contents consumed (and thus also not included in the mix)
 */
cljs.core.async.mix = (function cljs$core$async$mix(out){
var cs = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var solo_modes = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"pause","pause",-2095325672),null,new cljs.core.Keyword(null,"mute","mute",1151223646),null], null), null);
var attrs = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(solo_modes,new cljs.core.Keyword(null,"solo","solo",-316350075));
var solo_mode = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"mute","mute",1151223646));
var change = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(cljs.core.async.sliding_buffer((1)));
var changed = (function (){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(change,true);
});
var pick = (function (attr,chs){
return cljs.core.reduce_kv((function (ret,c,v){
if(cljs.core.truth_((attr.cljs$core$IFn$_invoke$arity$1 ? attr.cljs$core$IFn$_invoke$arity$1(v) : attr.call(null, v)))){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(ret,c);
} else {
return ret;
}
}),cljs.core.PersistentHashSet.EMPTY,chs);
});
var calc_state = (function (){
var chs = cljs.core.deref(cs);
var mode = cljs.core.deref(solo_mode);
var solos = pick(new cljs.core.Keyword(null,"solo","solo",-316350075),chs);
var pauses = pick(new cljs.core.Keyword(null,"pause","pause",-2095325672),chs);
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"solos","solos",1441458643),solos,new cljs.core.Keyword(null,"mutes","mutes",1068806309),pick(new cljs.core.Keyword(null,"mute","mute",1151223646),chs),new cljs.core.Keyword(null,"reads","reads",-1215067361),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(((((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(mode,new cljs.core.Keyword(null,"pause","pause",-2095325672))) && ((!(cljs.core.empty_QMARK_(solos))))))?cljs.core.vec(solos):cljs.core.vec(cljs.core.remove.cljs$core$IFn$_invoke$arity$2(pauses,cljs.core.keys(chs)))),change)], null);
});
var m = (new cljs.core.async.t_cljs$core$async19218(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,cljs.core.PersistentArrayMap.EMPTY));
var c__17689__auto___21183 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__17690__auto__ = (function (){var switch__17587__auto__ = (function (state_19325){
var state_val_19326 = (state_19325[(1)]);
if((state_val_19326 === (7))){
var inst_19284 = (state_19325[(2)]);
var state_19325__$1 = state_19325;
if(cljs.core.truth_(inst_19284)){
var statearr_19337_21185 = state_19325__$1;
(statearr_19337_21185[(1)] = (8));

} else {
var statearr_19338_21189 = state_19325__$1;
(statearr_19338_21189[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19326 === (20))){
var inst_19277 = (state_19325[(7)]);
var state_19325__$1 = state_19325;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_19325__$1,(23),out,inst_19277);
} else {
if((state_val_19326 === (1))){
var inst_19257 = calc_state();
var inst_19258 = cljs.core.__destructure_map(inst_19257);
var inst_19259 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_19258,new cljs.core.Keyword(null,"solos","solos",1441458643));
var inst_19260 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_19258,new cljs.core.Keyword(null,"mutes","mutes",1068806309));
var inst_19263 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_19258,new cljs.core.Keyword(null,"reads","reads",-1215067361));
var inst_19264 = inst_19257;
var state_19325__$1 = (function (){var statearr_19340 = state_19325;
(statearr_19340[(8)] = inst_19264);

(statearr_19340[(9)] = inst_19260);

(statearr_19340[(10)] = inst_19263);

(statearr_19340[(11)] = inst_19259);

return statearr_19340;
})();
var statearr_19341_21207 = state_19325__$1;
(statearr_19341_21207[(2)] = null);

(statearr_19341_21207[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19326 === (24))){
var inst_19267 = (state_19325[(12)]);
var inst_19264 = inst_19267;
var state_19325__$1 = (function (){var statearr_19342 = state_19325;
(statearr_19342[(8)] = inst_19264);

return statearr_19342;
})();
var statearr_19343_21211 = state_19325__$1;
(statearr_19343_21211[(2)] = null);

(statearr_19343_21211[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19326 === (4))){
var inst_19277 = (state_19325[(7)]);
var inst_19279 = (state_19325[(13)]);
var inst_19276 = (state_19325[(2)]);
var inst_19277__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_19276,(0),null);
var inst_19278 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_19276,(1),null);
var inst_19279__$1 = (inst_19277__$1 == null);
var state_19325__$1 = (function (){var statearr_19348 = state_19325;
(statearr_19348[(7)] = inst_19277__$1);

(statearr_19348[(13)] = inst_19279__$1);

(statearr_19348[(14)] = inst_19278);

return statearr_19348;
})();
if(cljs.core.truth_(inst_19279__$1)){
var statearr_19349_21220 = state_19325__$1;
(statearr_19349_21220[(1)] = (5));

} else {
var statearr_19350_21224 = state_19325__$1;
(statearr_19350_21224[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19326 === (15))){
var inst_19268 = (state_19325[(15)]);
var inst_19298 = (state_19325[(16)]);
var inst_19298__$1 = cljs.core.empty_QMARK_(inst_19268);
var state_19325__$1 = (function (){var statearr_19359 = state_19325;
(statearr_19359[(16)] = inst_19298__$1);

return statearr_19359;
})();
if(inst_19298__$1){
var statearr_19360_21225 = state_19325__$1;
(statearr_19360_21225[(1)] = (17));

} else {
var statearr_19361_21226 = state_19325__$1;
(statearr_19361_21226[(1)] = (18));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19326 === (21))){
var inst_19267 = (state_19325[(12)]);
var inst_19264 = inst_19267;
var state_19325__$1 = (function (){var statearr_19362 = state_19325;
(statearr_19362[(8)] = inst_19264);

return statearr_19362;
})();
var statearr_19363_21233 = state_19325__$1;
(statearr_19363_21233[(2)] = null);

(statearr_19363_21233[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19326 === (13))){
var inst_19291 = (state_19325[(2)]);
var inst_19292 = calc_state();
var inst_19264 = inst_19292;
var state_19325__$1 = (function (){var statearr_19364 = state_19325;
(statearr_19364[(8)] = inst_19264);

(statearr_19364[(17)] = inst_19291);

return statearr_19364;
})();
var statearr_19365_21239 = state_19325__$1;
(statearr_19365_21239[(2)] = null);

(statearr_19365_21239[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19326 === (22))){
var inst_19319 = (state_19325[(2)]);
var state_19325__$1 = state_19325;
var statearr_19366_21240 = state_19325__$1;
(statearr_19366_21240[(2)] = inst_19319);

(statearr_19366_21240[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19326 === (6))){
var inst_19278 = (state_19325[(14)]);
var inst_19282 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_19278,change);
var state_19325__$1 = state_19325;
var statearr_19367_21250 = state_19325__$1;
(statearr_19367_21250[(2)] = inst_19282);

(statearr_19367_21250[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19326 === (25))){
var state_19325__$1 = state_19325;
var statearr_19372_21251 = state_19325__$1;
(statearr_19372_21251[(2)] = null);

(statearr_19372_21251[(1)] = (26));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19326 === (17))){
var inst_19278 = (state_19325[(14)]);
var inst_19270 = (state_19325[(18)]);
var inst_19300 = (inst_19270.cljs$core$IFn$_invoke$arity$1 ? inst_19270.cljs$core$IFn$_invoke$arity$1(inst_19278) : inst_19270.call(null, inst_19278));
var inst_19301 = cljs.core.not(inst_19300);
var state_19325__$1 = state_19325;
var statearr_19373_21252 = state_19325__$1;
(statearr_19373_21252[(2)] = inst_19301);

(statearr_19373_21252[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19326 === (3))){
var inst_19323 = (state_19325[(2)]);
var state_19325__$1 = state_19325;
return cljs.core.async.impl.ioc_helpers.return_chan(state_19325__$1,inst_19323);
} else {
if((state_val_19326 === (12))){
var state_19325__$1 = state_19325;
var statearr_19374_21263 = state_19325__$1;
(statearr_19374_21263[(2)] = null);

(statearr_19374_21263[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19326 === (2))){
var inst_19264 = (state_19325[(8)]);
var inst_19267 = (state_19325[(12)]);
var inst_19267__$1 = cljs.core.__destructure_map(inst_19264);
var inst_19268 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_19267__$1,new cljs.core.Keyword(null,"solos","solos",1441458643));
var inst_19270 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_19267__$1,new cljs.core.Keyword(null,"mutes","mutes",1068806309));
var inst_19271 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_19267__$1,new cljs.core.Keyword(null,"reads","reads",-1215067361));
var state_19325__$1 = (function (){var statearr_19377 = state_19325;
(statearr_19377[(15)] = inst_19268);

(statearr_19377[(12)] = inst_19267__$1);

(statearr_19377[(18)] = inst_19270);

return statearr_19377;
})();
return cljs.core.async.ioc_alts_BANG_(state_19325__$1,(4),inst_19271);
} else {
if((state_val_19326 === (23))){
var inst_19310 = (state_19325[(2)]);
var state_19325__$1 = state_19325;
if(cljs.core.truth_(inst_19310)){
var statearr_19380_21278 = state_19325__$1;
(statearr_19380_21278[(1)] = (24));

} else {
var statearr_19381_21282 = state_19325__$1;
(statearr_19381_21282[(1)] = (25));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19326 === (19))){
var inst_19304 = (state_19325[(2)]);
var state_19325__$1 = state_19325;
var statearr_19382_21283 = state_19325__$1;
(statearr_19382_21283[(2)] = inst_19304);

(statearr_19382_21283[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19326 === (11))){
var inst_19278 = (state_19325[(14)]);
var inst_19288 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(cs,cljs.core.dissoc,inst_19278);
var state_19325__$1 = state_19325;
var statearr_19383_21291 = state_19325__$1;
(statearr_19383_21291[(2)] = inst_19288);

(statearr_19383_21291[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19326 === (9))){
var inst_19295 = (state_19325[(19)]);
var inst_19268 = (state_19325[(15)]);
var inst_19278 = (state_19325[(14)]);
var inst_19295__$1 = (inst_19268.cljs$core$IFn$_invoke$arity$1 ? inst_19268.cljs$core$IFn$_invoke$arity$1(inst_19278) : inst_19268.call(null, inst_19278));
var state_19325__$1 = (function (){var statearr_19384 = state_19325;
(statearr_19384[(19)] = inst_19295__$1);

return statearr_19384;
})();
if(cljs.core.truth_(inst_19295__$1)){
var statearr_19385_21292 = state_19325__$1;
(statearr_19385_21292[(1)] = (14));

} else {
var statearr_19386_21293 = state_19325__$1;
(statearr_19386_21293[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19326 === (5))){
var inst_19279 = (state_19325[(13)]);
var state_19325__$1 = state_19325;
var statearr_19392_21298 = state_19325__$1;
(statearr_19392_21298[(2)] = inst_19279);

(statearr_19392_21298[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19326 === (14))){
var inst_19295 = (state_19325[(19)]);
var state_19325__$1 = state_19325;
var statearr_19393_21302 = state_19325__$1;
(statearr_19393_21302[(2)] = inst_19295);

(statearr_19393_21302[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19326 === (26))){
var inst_19315 = (state_19325[(2)]);
var state_19325__$1 = state_19325;
var statearr_19394_21307 = state_19325__$1;
(statearr_19394_21307[(2)] = inst_19315);

(statearr_19394_21307[(1)] = (22));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19326 === (16))){
var inst_19306 = (state_19325[(2)]);
var state_19325__$1 = state_19325;
if(cljs.core.truth_(inst_19306)){
var statearr_19395_21313 = state_19325__$1;
(statearr_19395_21313[(1)] = (20));

} else {
var statearr_19396_21314 = state_19325__$1;
(statearr_19396_21314[(1)] = (21));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19326 === (10))){
var inst_19321 = (state_19325[(2)]);
var state_19325__$1 = state_19325;
var statearr_19398_21315 = state_19325__$1;
(statearr_19398_21315[(2)] = inst_19321);

(statearr_19398_21315[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19326 === (18))){
var inst_19298 = (state_19325[(16)]);
var state_19325__$1 = state_19325;
var statearr_19401_21320 = state_19325__$1;
(statearr_19401_21320[(2)] = inst_19298);

(statearr_19401_21320[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19326 === (8))){
var inst_19277 = (state_19325[(7)]);
var inst_19286 = (inst_19277 == null);
var state_19325__$1 = state_19325;
if(cljs.core.truth_(inst_19286)){
var statearr_19405_21325 = state_19325__$1;
(statearr_19405_21325[(1)] = (11));

} else {
var statearr_19406_21326 = state_19325__$1;
(statearr_19406_21326[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$mix_$_state_machine__17588__auto__ = null;
var cljs$core$async$mix_$_state_machine__17588__auto____0 = (function (){
var statearr_19410 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_19410[(0)] = cljs$core$async$mix_$_state_machine__17588__auto__);

(statearr_19410[(1)] = (1));

return statearr_19410;
});
var cljs$core$async$mix_$_state_machine__17588__auto____1 = (function (state_19325){
while(true){
var ret_value__17589__auto__ = (function (){try{while(true){
var result__17590__auto__ = switch__17587__auto__(state_19325);
if(cljs.core.keyword_identical_QMARK_(result__17590__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__17590__auto__;
}
break;
}
}catch (e19411){var ex__17591__auto__ = e19411;
var statearr_19412_21337 = state_19325;
(statearr_19412_21337[(2)] = ex__17591__auto__);


if(cljs.core.seq((state_19325[(4)]))){
var statearr_19414_21338 = state_19325;
(statearr_19414_21338[(1)] = cljs.core.first((state_19325[(4)])));

} else {
throw ex__17591__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__17589__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__21339 = state_19325;
state_19325 = G__21339;
continue;
} else {
return ret_value__17589__auto__;
}
break;
}
});
cljs$core$async$mix_$_state_machine__17588__auto__ = function(state_19325){
switch(arguments.length){
case 0:
return cljs$core$async$mix_$_state_machine__17588__auto____0.call(this);
case 1:
return cljs$core$async$mix_$_state_machine__17588__auto____1.call(this,state_19325);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mix_$_state_machine__17588__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mix_$_state_machine__17588__auto____0;
cljs$core$async$mix_$_state_machine__17588__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mix_$_state_machine__17588__auto____1;
return cljs$core$async$mix_$_state_machine__17588__auto__;
})()
})();
var state__17691__auto__ = (function (){var statearr_19419 = f__17690__auto__();
(statearr_19419[(6)] = c__17689__auto___21183);

return statearr_19419;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__17691__auto__);
}));


return m;
});
/**
 * Adds ch as an input to the mix
 */
cljs.core.async.admix = (function cljs$core$async$admix(mix,ch){
return cljs.core.async.admix_STAR_(mix,ch);
});
/**
 * Removes ch as an input to the mix
 */
cljs.core.async.unmix = (function cljs$core$async$unmix(mix,ch){
return cljs.core.async.unmix_STAR_(mix,ch);
});
/**
 * removes all inputs from the mix
 */
cljs.core.async.unmix_all = (function cljs$core$async$unmix_all(mix){
return cljs.core.async.unmix_all_STAR_(mix);
});
/**
 * Atomically sets the state(s) of one or more channels in a mix. The
 *   state map is a map of channels -> channel-state-map. A
 *   channel-state-map is a map of attrs -> boolean, where attr is one or
 *   more of :mute, :pause or :solo. Any states supplied are merged with
 *   the current state.
 * 
 *   Note that channels can be added to a mix via toggle, which can be
 *   used to add channels in a particular (e.g. paused) state.
 */
cljs.core.async.toggle = (function cljs$core$async$toggle(mix,state_map){
return cljs.core.async.toggle_STAR_(mix,state_map);
});
/**
 * Sets the solo mode of the mix. mode must be one of :mute or :pause
 */
cljs.core.async.solo_mode = (function cljs$core$async$solo_mode(mix,mode){
return cljs.core.async.solo_mode_STAR_(mix,mode);
});

/**
 * @interface
 */
cljs.core.async.Pub = function(){};

var cljs$core$async$Pub$sub_STAR_$dyn_21346 = (function (p,v,ch,close_QMARK_){
var x__5350__auto__ = (((p == null))?null:p);
var m__5351__auto__ = (cljs.core.async.sub_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$4 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$4(p,v,ch,close_QMARK_) : m__5351__auto__.call(null, p,v,ch,close_QMARK_));
} else {
var m__5349__auto__ = (cljs.core.async.sub_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$4 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$4(p,v,ch,close_QMARK_) : m__5349__auto__.call(null, p,v,ch,close_QMARK_));
} else {
throw cljs.core.missing_protocol("Pub.sub*",p);
}
}
});
cljs.core.async.sub_STAR_ = (function cljs$core$async$sub_STAR_(p,v,ch,close_QMARK_){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$sub_STAR_$arity$4 == null)))))){
return p.cljs$core$async$Pub$sub_STAR_$arity$4(p,v,ch,close_QMARK_);
} else {
return cljs$core$async$Pub$sub_STAR_$dyn_21346(p,v,ch,close_QMARK_);
}
});

var cljs$core$async$Pub$unsub_STAR_$dyn_21354 = (function (p,v,ch){
var x__5350__auto__ = (((p == null))?null:p);
var m__5351__auto__ = (cljs.core.async.unsub_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$3(p,v,ch) : m__5351__auto__.call(null, p,v,ch));
} else {
var m__5349__auto__ = (cljs.core.async.unsub_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$3(p,v,ch) : m__5349__auto__.call(null, p,v,ch));
} else {
throw cljs.core.missing_protocol("Pub.unsub*",p);
}
}
});
cljs.core.async.unsub_STAR_ = (function cljs$core$async$unsub_STAR_(p,v,ch){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$unsub_STAR_$arity$3 == null)))))){
return p.cljs$core$async$Pub$unsub_STAR_$arity$3(p,v,ch);
} else {
return cljs$core$async$Pub$unsub_STAR_$dyn_21354(p,v,ch);
}
});

var cljs$core$async$Pub$unsub_all_STAR_$dyn_21357 = (function() {
var G__21358 = null;
var G__21358__1 = (function (p){
var x__5350__auto__ = (((p == null))?null:p);
var m__5351__auto__ = (cljs.core.async.unsub_all_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$1(p) : m__5351__auto__.call(null, p));
} else {
var m__5349__auto__ = (cljs.core.async.unsub_all_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$1(p) : m__5349__auto__.call(null, p));
} else {
throw cljs.core.missing_protocol("Pub.unsub-all*",p);
}
}
});
var G__21358__2 = (function (p,v){
var x__5350__auto__ = (((p == null))?null:p);
var m__5351__auto__ = (cljs.core.async.unsub_all_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$2(p,v) : m__5351__auto__.call(null, p,v));
} else {
var m__5349__auto__ = (cljs.core.async.unsub_all_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$2(p,v) : m__5349__auto__.call(null, p,v));
} else {
throw cljs.core.missing_protocol("Pub.unsub-all*",p);
}
}
});
G__21358 = function(p,v){
switch(arguments.length){
case 1:
return G__21358__1.call(this,p);
case 2:
return G__21358__2.call(this,p,v);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__21358.cljs$core$IFn$_invoke$arity$1 = G__21358__1;
G__21358.cljs$core$IFn$_invoke$arity$2 = G__21358__2;
return G__21358;
})()
;
cljs.core.async.unsub_all_STAR_ = (function cljs$core$async$unsub_all_STAR_(var_args){
var G__19432 = arguments.length;
switch (G__19432) {
case 1:
return cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$1 = (function (p){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$unsub_all_STAR_$arity$1 == null)))))){
return p.cljs$core$async$Pub$unsub_all_STAR_$arity$1(p);
} else {
return cljs$core$async$Pub$unsub_all_STAR_$dyn_21357(p);
}
}));

(cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$2 = (function (p,v){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$unsub_all_STAR_$arity$2 == null)))))){
return p.cljs$core$async$Pub$unsub_all_STAR_$arity$2(p,v);
} else {
return cljs$core$async$Pub$unsub_all_STAR_$dyn_21357(p,v);
}
}));

(cljs.core.async.unsub_all_STAR_.cljs$lang$maxFixedArity = 2);



/**
* @constructor
 * @implements {cljs.core.async.Pub}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.async.Mux}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async19502 = (function (ch,topic_fn,buf_fn,mults,ensure_mult,meta19503){
this.ch = ch;
this.topic_fn = topic_fn;
this.buf_fn = buf_fn;
this.mults = mults;
this.ensure_mult = ensure_mult;
this.meta19503 = meta19503;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async19502.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_19504,meta19503__$1){
var self__ = this;
var _19504__$1 = this;
return (new cljs.core.async.t_cljs$core$async19502(self__.ch,self__.topic_fn,self__.buf_fn,self__.mults,self__.ensure_mult,meta19503__$1));
}));

(cljs.core.async.t_cljs$core$async19502.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_19504){
var self__ = this;
var _19504__$1 = this;
return self__.meta19503;
}));

(cljs.core.async.t_cljs$core$async19502.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async19502.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.ch;
}));

(cljs.core.async.t_cljs$core$async19502.prototype.cljs$core$async$Pub$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async19502.prototype.cljs$core$async$Pub$sub_STAR_$arity$4 = (function (p,topic,ch__$1,close_QMARK_){
var self__ = this;
var p__$1 = this;
var m = (self__.ensure_mult.cljs$core$IFn$_invoke$arity$1 ? self__.ensure_mult.cljs$core$IFn$_invoke$arity$1(topic) : self__.ensure_mult.call(null, topic));
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3(m,ch__$1,close_QMARK_);
}));

(cljs.core.async.t_cljs$core$async19502.prototype.cljs$core$async$Pub$unsub_STAR_$arity$3 = (function (p,topic,ch__$1){
var self__ = this;
var p__$1 = this;
var temp__5804__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(self__.mults),topic);
if(cljs.core.truth_(temp__5804__auto__)){
var m = temp__5804__auto__;
return cljs.core.async.untap(m,ch__$1);
} else {
return null;
}
}));

(cljs.core.async.t_cljs$core$async19502.prototype.cljs$core$async$Pub$unsub_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.reset_BANG_(self__.mults,cljs.core.PersistentArrayMap.EMPTY);
}));

(cljs.core.async.t_cljs$core$async19502.prototype.cljs$core$async$Pub$unsub_all_STAR_$arity$2 = (function (_,topic){
var self__ = this;
var ___$1 = this;
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.mults,cljs.core.dissoc,topic);
}));

(cljs.core.async.t_cljs$core$async19502.getBasis = (function (){
return new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"topic-fn","topic-fn",-862449736,null),new cljs.core.Symbol(null,"buf-fn","buf-fn",-1200281591,null),new cljs.core.Symbol(null,"mults","mults",-461114485,null),new cljs.core.Symbol(null,"ensure-mult","ensure-mult",1796584816,null),new cljs.core.Symbol(null,"meta19503","meta19503",1427786810,null)], null);
}));

(cljs.core.async.t_cljs$core$async19502.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async19502.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async19502");

(cljs.core.async.t_cljs$core$async19502.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async19502");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async19502.
 */
cljs.core.async.__GT_t_cljs$core$async19502 = (function cljs$core$async$__GT_t_cljs$core$async19502(ch,topic_fn,buf_fn,mults,ensure_mult,meta19503){
return (new cljs.core.async.t_cljs$core$async19502(ch,topic_fn,buf_fn,mults,ensure_mult,meta19503));
});


/**
 * Creates and returns a pub(lication) of the supplied channel,
 *   partitioned into topics by the topic-fn. topic-fn will be applied to
 *   each value on the channel and the result will determine the 'topic'
 *   on which that value will be put. Channels can be subscribed to
 *   receive copies of topics using 'sub', and unsubscribed using
 *   'unsub'. Each topic will be handled by an internal mult on a
 *   dedicated channel. By default these internal channels are
 *   unbuffered, but a buf-fn can be supplied which, given a topic,
 *   creates a buffer with desired properties.
 * 
 *   Each item is distributed to all subs in parallel and synchronously,
 *   i.e. each sub must accept before the next item is distributed. Use
 *   buffering/windowing to prevent slow subs from holding up the pub.
 * 
 *   Items received when there are no matching subs get dropped.
 * 
 *   Note that if buf-fns are used then each topic is handled
 *   asynchronously, i.e. if a channel is subscribed to more than one
 *   topic it should not expect them to be interleaved identically with
 *   the source.
 */
cljs.core.async.pub = (function cljs$core$async$pub(var_args){
var G__19441 = arguments.length;
switch (G__19441) {
case 2:
return cljs.core.async.pub.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.pub.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.pub.cljs$core$IFn$_invoke$arity$2 = (function (ch,topic_fn){
return cljs.core.async.pub.cljs$core$IFn$_invoke$arity$3(ch,topic_fn,cljs.core.constantly(null));
}));

(cljs.core.async.pub.cljs$core$IFn$_invoke$arity$3 = (function (ch,topic_fn,buf_fn){
var mults = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var ensure_mult = (function (topic){
var or__5002__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(mults),topic);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(mults,(function (p1__19438_SHARP_){
if(cljs.core.truth_((p1__19438_SHARP_.cljs$core$IFn$_invoke$arity$1 ? p1__19438_SHARP_.cljs$core$IFn$_invoke$arity$1(topic) : p1__19438_SHARP_.call(null, topic)))){
return p1__19438_SHARP_;
} else {
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(p1__19438_SHARP_,topic,cljs.core.async.mult(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((buf_fn.cljs$core$IFn$_invoke$arity$1 ? buf_fn.cljs$core$IFn$_invoke$arity$1(topic) : buf_fn.call(null, topic)))));
}
})),topic);
}
});
var p = (new cljs.core.async.t_cljs$core$async19502(ch,topic_fn,buf_fn,mults,ensure_mult,cljs.core.PersistentArrayMap.EMPTY));
var c__17689__auto___21374 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__17690__auto__ = (function (){var switch__17587__auto__ = (function (state_19599){
var state_val_19600 = (state_19599[(1)]);
if((state_val_19600 === (7))){
var inst_19595 = (state_19599[(2)]);
var state_19599__$1 = state_19599;
var statearr_19605_21376 = state_19599__$1;
(statearr_19605_21376[(2)] = inst_19595);

(statearr_19605_21376[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19600 === (20))){
var state_19599__$1 = state_19599;
var statearr_19606_21377 = state_19599__$1;
(statearr_19606_21377[(2)] = null);

(statearr_19606_21377[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19600 === (1))){
var state_19599__$1 = state_19599;
var statearr_19607_21378 = state_19599__$1;
(statearr_19607_21378[(2)] = null);

(statearr_19607_21378[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19600 === (24))){
var inst_19575 = (state_19599[(7)]);
var inst_19584 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(mults,cljs.core.dissoc,inst_19575);
var state_19599__$1 = state_19599;
var statearr_19608_21379 = state_19599__$1;
(statearr_19608_21379[(2)] = inst_19584);

(statearr_19608_21379[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19600 === (4))){
var inst_19524 = (state_19599[(8)]);
var inst_19524__$1 = (state_19599[(2)]);
var inst_19525 = (inst_19524__$1 == null);
var state_19599__$1 = (function (){var statearr_19609 = state_19599;
(statearr_19609[(8)] = inst_19524__$1);

return statearr_19609;
})();
if(cljs.core.truth_(inst_19525)){
var statearr_19610_21380 = state_19599__$1;
(statearr_19610_21380[(1)] = (5));

} else {
var statearr_19611_21381 = state_19599__$1;
(statearr_19611_21381[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19600 === (15))){
var inst_19568 = (state_19599[(2)]);
var state_19599__$1 = state_19599;
var statearr_19612_21387 = state_19599__$1;
(statearr_19612_21387[(2)] = inst_19568);

(statearr_19612_21387[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19600 === (21))){
var inst_19590 = (state_19599[(2)]);
var state_19599__$1 = (function (){var statearr_19613 = state_19599;
(statearr_19613[(9)] = inst_19590);

return statearr_19613;
})();
var statearr_19614_21388 = state_19599__$1;
(statearr_19614_21388[(2)] = null);

(statearr_19614_21388[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19600 === (13))){
var inst_19548 = (state_19599[(10)]);
var inst_19551 = cljs.core.chunked_seq_QMARK_(inst_19548);
var state_19599__$1 = state_19599;
if(inst_19551){
var statearr_19615_21389 = state_19599__$1;
(statearr_19615_21389[(1)] = (16));

} else {
var statearr_19616_21390 = state_19599__$1;
(statearr_19616_21390[(1)] = (17));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19600 === (22))){
var inst_19581 = (state_19599[(2)]);
var state_19599__$1 = state_19599;
if(cljs.core.truth_(inst_19581)){
var statearr_19617_21391 = state_19599__$1;
(statearr_19617_21391[(1)] = (23));

} else {
var statearr_19618_21392 = state_19599__$1;
(statearr_19618_21392[(1)] = (24));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19600 === (6))){
var inst_19577 = (state_19599[(11)]);
var inst_19524 = (state_19599[(8)]);
var inst_19575 = (state_19599[(7)]);
var inst_19575__$1 = (topic_fn.cljs$core$IFn$_invoke$arity$1 ? topic_fn.cljs$core$IFn$_invoke$arity$1(inst_19524) : topic_fn.call(null, inst_19524));
var inst_19576 = cljs.core.deref(mults);
var inst_19577__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_19576,inst_19575__$1);
var state_19599__$1 = (function (){var statearr_19621 = state_19599;
(statearr_19621[(11)] = inst_19577__$1);

(statearr_19621[(7)] = inst_19575__$1);

return statearr_19621;
})();
if(cljs.core.truth_(inst_19577__$1)){
var statearr_19624_21393 = state_19599__$1;
(statearr_19624_21393[(1)] = (19));

} else {
var statearr_19625_21394 = state_19599__$1;
(statearr_19625_21394[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19600 === (25))){
var inst_19586 = (state_19599[(2)]);
var state_19599__$1 = state_19599;
var statearr_19626_21395 = state_19599__$1;
(statearr_19626_21395[(2)] = inst_19586);

(statearr_19626_21395[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19600 === (17))){
var inst_19548 = (state_19599[(10)]);
var inst_19558 = cljs.core.first(inst_19548);
var inst_19560 = cljs.core.async.muxch_STAR_(inst_19558);
var inst_19561 = cljs.core.async.close_BANG_(inst_19560);
var inst_19562 = cljs.core.next(inst_19548);
var inst_19534 = inst_19562;
var inst_19535 = null;
var inst_19536 = (0);
var inst_19537 = (0);
var state_19599__$1 = (function (){var statearr_19627 = state_19599;
(statearr_19627[(12)] = inst_19561);

(statearr_19627[(13)] = inst_19534);

(statearr_19627[(14)] = inst_19537);

(statearr_19627[(15)] = inst_19536);

(statearr_19627[(16)] = inst_19535);

return statearr_19627;
})();
var statearr_19628_21396 = state_19599__$1;
(statearr_19628_21396[(2)] = null);

(statearr_19628_21396[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19600 === (3))){
var inst_19597 = (state_19599[(2)]);
var state_19599__$1 = state_19599;
return cljs.core.async.impl.ioc_helpers.return_chan(state_19599__$1,inst_19597);
} else {
if((state_val_19600 === (12))){
var inst_19570 = (state_19599[(2)]);
var state_19599__$1 = state_19599;
var statearr_19630_21403 = state_19599__$1;
(statearr_19630_21403[(2)] = inst_19570);

(statearr_19630_21403[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19600 === (2))){
var state_19599__$1 = state_19599;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_19599__$1,(4),ch);
} else {
if((state_val_19600 === (23))){
var state_19599__$1 = state_19599;
var statearr_19636_21404 = state_19599__$1;
(statearr_19636_21404[(2)] = null);

(statearr_19636_21404[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19600 === (19))){
var inst_19577 = (state_19599[(11)]);
var inst_19524 = (state_19599[(8)]);
var inst_19579 = cljs.core.async.muxch_STAR_(inst_19577);
var state_19599__$1 = state_19599;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_19599__$1,(22),inst_19579,inst_19524);
} else {
if((state_val_19600 === (11))){
var inst_19534 = (state_19599[(13)]);
var inst_19548 = (state_19599[(10)]);
var inst_19548__$1 = cljs.core.seq(inst_19534);
var state_19599__$1 = (function (){var statearr_19641 = state_19599;
(statearr_19641[(10)] = inst_19548__$1);

return statearr_19641;
})();
if(inst_19548__$1){
var statearr_19642_21409 = state_19599__$1;
(statearr_19642_21409[(1)] = (13));

} else {
var statearr_19643_21410 = state_19599__$1;
(statearr_19643_21410[(1)] = (14));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19600 === (9))){
var inst_19572 = (state_19599[(2)]);
var state_19599__$1 = state_19599;
var statearr_19645_21413 = state_19599__$1;
(statearr_19645_21413[(2)] = inst_19572);

(statearr_19645_21413[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19600 === (5))){
var inst_19531 = cljs.core.deref(mults);
var inst_19532 = cljs.core.vals(inst_19531);
var inst_19533 = cljs.core.seq(inst_19532);
var inst_19534 = inst_19533;
var inst_19535 = null;
var inst_19536 = (0);
var inst_19537 = (0);
var state_19599__$1 = (function (){var statearr_19646 = state_19599;
(statearr_19646[(13)] = inst_19534);

(statearr_19646[(14)] = inst_19537);

(statearr_19646[(15)] = inst_19536);

(statearr_19646[(16)] = inst_19535);

return statearr_19646;
})();
var statearr_19647_21415 = state_19599__$1;
(statearr_19647_21415[(2)] = null);

(statearr_19647_21415[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19600 === (14))){
var state_19599__$1 = state_19599;
var statearr_19651_21417 = state_19599__$1;
(statearr_19651_21417[(2)] = null);

(statearr_19651_21417[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19600 === (16))){
var inst_19548 = (state_19599[(10)]);
var inst_19553 = cljs.core.chunk_first(inst_19548);
var inst_19554 = cljs.core.chunk_rest(inst_19548);
var inst_19555 = cljs.core.count(inst_19553);
var inst_19534 = inst_19554;
var inst_19535 = inst_19553;
var inst_19536 = inst_19555;
var inst_19537 = (0);
var state_19599__$1 = (function (){var statearr_19653 = state_19599;
(statearr_19653[(13)] = inst_19534);

(statearr_19653[(14)] = inst_19537);

(statearr_19653[(15)] = inst_19536);

(statearr_19653[(16)] = inst_19535);

return statearr_19653;
})();
var statearr_19654_21418 = state_19599__$1;
(statearr_19654_21418[(2)] = null);

(statearr_19654_21418[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19600 === (10))){
var inst_19534 = (state_19599[(13)]);
var inst_19537 = (state_19599[(14)]);
var inst_19536 = (state_19599[(15)]);
var inst_19535 = (state_19599[(16)]);
var inst_19542 = cljs.core._nth(inst_19535,inst_19537);
var inst_19543 = cljs.core.async.muxch_STAR_(inst_19542);
var inst_19544 = cljs.core.async.close_BANG_(inst_19543);
var inst_19545 = (inst_19537 + (1));
var tmp19648 = inst_19534;
var tmp19649 = inst_19536;
var tmp19650 = inst_19535;
var inst_19534__$1 = tmp19648;
var inst_19535__$1 = tmp19650;
var inst_19536__$1 = tmp19649;
var inst_19537__$1 = inst_19545;
var state_19599__$1 = (function (){var statearr_19659 = state_19599;
(statearr_19659[(13)] = inst_19534__$1);

(statearr_19659[(17)] = inst_19544);

(statearr_19659[(14)] = inst_19537__$1);

(statearr_19659[(15)] = inst_19536__$1);

(statearr_19659[(16)] = inst_19535__$1);

return statearr_19659;
})();
var statearr_19660_21427 = state_19599__$1;
(statearr_19660_21427[(2)] = null);

(statearr_19660_21427[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19600 === (18))){
var inst_19565 = (state_19599[(2)]);
var state_19599__$1 = state_19599;
var statearr_19661_21428 = state_19599__$1;
(statearr_19661_21428[(2)] = inst_19565);

(statearr_19661_21428[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19600 === (8))){
var inst_19537 = (state_19599[(14)]);
var inst_19536 = (state_19599[(15)]);
var inst_19539 = (inst_19537 < inst_19536);
var inst_19540 = inst_19539;
var state_19599__$1 = state_19599;
if(cljs.core.truth_(inst_19540)){
var statearr_19662_21429 = state_19599__$1;
(statearr_19662_21429[(1)] = (10));

} else {
var statearr_19663_21430 = state_19599__$1;
(statearr_19663_21430[(1)] = (11));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__17588__auto__ = null;
var cljs$core$async$state_machine__17588__auto____0 = (function (){
var statearr_19664 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_19664[(0)] = cljs$core$async$state_machine__17588__auto__);

(statearr_19664[(1)] = (1));

return statearr_19664;
});
var cljs$core$async$state_machine__17588__auto____1 = (function (state_19599){
while(true){
var ret_value__17589__auto__ = (function (){try{while(true){
var result__17590__auto__ = switch__17587__auto__(state_19599);
if(cljs.core.keyword_identical_QMARK_(result__17590__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__17590__auto__;
}
break;
}
}catch (e19665){var ex__17591__auto__ = e19665;
var statearr_19670_21432 = state_19599;
(statearr_19670_21432[(2)] = ex__17591__auto__);


if(cljs.core.seq((state_19599[(4)]))){
var statearr_19672_21433 = state_19599;
(statearr_19672_21433[(1)] = cljs.core.first((state_19599[(4)])));

} else {
throw ex__17591__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__17589__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__21436 = state_19599;
state_19599 = G__21436;
continue;
} else {
return ret_value__17589__auto__;
}
break;
}
});
cljs$core$async$state_machine__17588__auto__ = function(state_19599){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__17588__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__17588__auto____1.call(this,state_19599);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__17588__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__17588__auto____0;
cljs$core$async$state_machine__17588__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__17588__auto____1;
return cljs$core$async$state_machine__17588__auto__;
})()
})();
var state__17691__auto__ = (function (){var statearr_19674 = f__17690__auto__();
(statearr_19674[(6)] = c__17689__auto___21374);

return statearr_19674;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__17691__auto__);
}));


return p;
}));

(cljs.core.async.pub.cljs$lang$maxFixedArity = 3);

/**
 * Subscribes a channel to a topic of a pub.
 * 
 *   By default the channel will be closed when the source closes,
 *   but can be determined by the close? parameter.
 */
cljs.core.async.sub = (function cljs$core$async$sub(var_args){
var G__19677 = arguments.length;
switch (G__19677) {
case 3:
return cljs.core.async.sub.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return cljs.core.async.sub.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.sub.cljs$core$IFn$_invoke$arity$3 = (function (p,topic,ch){
return cljs.core.async.sub.cljs$core$IFn$_invoke$arity$4(p,topic,ch,true);
}));

(cljs.core.async.sub.cljs$core$IFn$_invoke$arity$4 = (function (p,topic,ch,close_QMARK_){
return cljs.core.async.sub_STAR_(p,topic,ch,close_QMARK_);
}));

(cljs.core.async.sub.cljs$lang$maxFixedArity = 4);

/**
 * Unsubscribes a channel from a topic of a pub
 */
cljs.core.async.unsub = (function cljs$core$async$unsub(p,topic,ch){
return cljs.core.async.unsub_STAR_(p,topic,ch);
});
/**
 * Unsubscribes all channels from a pub, or a topic of a pub
 */
cljs.core.async.unsub_all = (function cljs$core$async$unsub_all(var_args){
var G__19688 = arguments.length;
switch (G__19688) {
case 1:
return cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$1 = (function (p){
return cljs.core.async.unsub_all_STAR_(p);
}));

(cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$2 = (function (p,topic){
return cljs.core.async.unsub_all_STAR_(p,topic);
}));

(cljs.core.async.unsub_all.cljs$lang$maxFixedArity = 2);

/**
 * Takes a function and a collection of source channels, and returns a
 *   channel which contains the values produced by applying f to the set
 *   of first items taken from each source channel, followed by applying
 *   f to the set of second items from each channel, until any one of the
 *   channels is closed, at which point the output channel will be
 *   closed. The returned channel will be unbuffered by default, or a
 *   buf-or-n can be supplied
 */
cljs.core.async.map = (function cljs$core$async$map(var_args){
var G__19702 = arguments.length;
switch (G__19702) {
case 2:
return cljs.core.async.map.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.map.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.map.cljs$core$IFn$_invoke$arity$2 = (function (f,chs){
return cljs.core.async.map.cljs$core$IFn$_invoke$arity$3(f,chs,null);
}));

(cljs.core.async.map.cljs$core$IFn$_invoke$arity$3 = (function (f,chs,buf_or_n){
var chs__$1 = cljs.core.vec(chs);
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var cnt = cljs.core.count(chs__$1);
var rets = cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(cnt);
var dchan = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
var dctr = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var done = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (i){
return (function (ret){
(rets[i] = ret);

if((cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(dctr,cljs.core.dec) === (0))){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(dchan,rets.slice((0)));
} else {
return null;
}
});
}),cljs.core.range.cljs$core$IFn$_invoke$arity$1(cnt));
if((cnt === (0))){
cljs.core.async.close_BANG_(out);
} else {
var c__17689__auto___21444 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__17690__auto__ = (function (){var switch__17587__auto__ = (function (state_19762){
var state_val_19763 = (state_19762[(1)]);
if((state_val_19763 === (7))){
var state_19762__$1 = state_19762;
var statearr_19764_21445 = state_19762__$1;
(statearr_19764_21445[(2)] = null);

(statearr_19764_21445[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19763 === (1))){
var state_19762__$1 = state_19762;
var statearr_19765_21450 = state_19762__$1;
(statearr_19765_21450[(2)] = null);

(statearr_19765_21450[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19763 === (4))){
var inst_19722 = (state_19762[(7)]);
var inst_19723 = (state_19762[(8)]);
var inst_19725 = (inst_19723 < inst_19722);
var state_19762__$1 = state_19762;
if(cljs.core.truth_(inst_19725)){
var statearr_19766_21455 = state_19762__$1;
(statearr_19766_21455[(1)] = (6));

} else {
var statearr_19767_21456 = state_19762__$1;
(statearr_19767_21456[(1)] = (7));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19763 === (15))){
var inst_19748 = (state_19762[(9)]);
var inst_19753 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(f,inst_19748);
var state_19762__$1 = state_19762;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_19762__$1,(17),out,inst_19753);
} else {
if((state_val_19763 === (13))){
var inst_19748 = (state_19762[(9)]);
var inst_19748__$1 = (state_19762[(2)]);
var inst_19749 = cljs.core.some(cljs.core.nil_QMARK_,inst_19748__$1);
var state_19762__$1 = (function (){var statearr_19772 = state_19762;
(statearr_19772[(9)] = inst_19748__$1);

return statearr_19772;
})();
if(cljs.core.truth_(inst_19749)){
var statearr_19773_21458 = state_19762__$1;
(statearr_19773_21458[(1)] = (14));

} else {
var statearr_19774_21459 = state_19762__$1;
(statearr_19774_21459[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19763 === (6))){
var state_19762__$1 = state_19762;
var statearr_19775_21460 = state_19762__$1;
(statearr_19775_21460[(2)] = null);

(statearr_19775_21460[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19763 === (17))){
var inst_19755 = (state_19762[(2)]);
var state_19762__$1 = (function (){var statearr_19777 = state_19762;
(statearr_19777[(10)] = inst_19755);

return statearr_19777;
})();
var statearr_19778_21461 = state_19762__$1;
(statearr_19778_21461[(2)] = null);

(statearr_19778_21461[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19763 === (3))){
var inst_19760 = (state_19762[(2)]);
var state_19762__$1 = state_19762;
return cljs.core.async.impl.ioc_helpers.return_chan(state_19762__$1,inst_19760);
} else {
if((state_val_19763 === (12))){
var _ = (function (){var statearr_19781 = state_19762;
(statearr_19781[(4)] = cljs.core.rest((state_19762[(4)])));

return statearr_19781;
})();
var state_19762__$1 = state_19762;
var ex19776 = (state_19762__$1[(2)]);
var statearr_19782_21462 = state_19762__$1;
(statearr_19782_21462[(5)] = ex19776);


if((ex19776 instanceof Object)){
var statearr_19783_21463 = state_19762__$1;
(statearr_19783_21463[(1)] = (11));

(statearr_19783_21463[(5)] = null);

} else {
throw ex19776;

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19763 === (2))){
var inst_19721 = cljs.core.reset_BANG_(dctr,cnt);
var inst_19722 = cnt;
var inst_19723 = (0);
var state_19762__$1 = (function (){var statearr_19797 = state_19762;
(statearr_19797[(7)] = inst_19722);

(statearr_19797[(11)] = inst_19721);

(statearr_19797[(8)] = inst_19723);

return statearr_19797;
})();
var statearr_19798_21470 = state_19762__$1;
(statearr_19798_21470[(2)] = null);

(statearr_19798_21470[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19763 === (11))){
var inst_19727 = (state_19762[(2)]);
var inst_19728 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(dctr,cljs.core.dec);
var state_19762__$1 = (function (){var statearr_19799 = state_19762;
(statearr_19799[(12)] = inst_19727);

return statearr_19799;
})();
var statearr_19803_21476 = state_19762__$1;
(statearr_19803_21476[(2)] = inst_19728);

(statearr_19803_21476[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19763 === (9))){
var inst_19723 = (state_19762[(8)]);
var _ = (function (){var statearr_19804 = state_19762;
(statearr_19804[(4)] = cljs.core.cons((12),(state_19762[(4)])));

return statearr_19804;
})();
var inst_19734 = (chs__$1.cljs$core$IFn$_invoke$arity$1 ? chs__$1.cljs$core$IFn$_invoke$arity$1(inst_19723) : chs__$1.call(null, inst_19723));
var inst_19735 = (done.cljs$core$IFn$_invoke$arity$1 ? done.cljs$core$IFn$_invoke$arity$1(inst_19723) : done.call(null, inst_19723));
var inst_19736 = cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$2(inst_19734,inst_19735);
var ___$1 = (function (){var statearr_19805 = state_19762;
(statearr_19805[(4)] = cljs.core.rest((state_19762[(4)])));

return statearr_19805;
})();
var state_19762__$1 = state_19762;
var statearr_19806_21495 = state_19762__$1;
(statearr_19806_21495[(2)] = inst_19736);

(statearr_19806_21495[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19763 === (5))){
var inst_19746 = (state_19762[(2)]);
var state_19762__$1 = (function (){var statearr_19807 = state_19762;
(statearr_19807[(13)] = inst_19746);

return statearr_19807;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_19762__$1,(13),dchan);
} else {
if((state_val_19763 === (14))){
var inst_19751 = cljs.core.async.close_BANG_(out);
var state_19762__$1 = state_19762;
var statearr_19808_21496 = state_19762__$1;
(statearr_19808_21496[(2)] = inst_19751);

(statearr_19808_21496[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19763 === (16))){
var inst_19758 = (state_19762[(2)]);
var state_19762__$1 = state_19762;
var statearr_19813_21497 = state_19762__$1;
(statearr_19813_21497[(2)] = inst_19758);

(statearr_19813_21497[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19763 === (10))){
var inst_19723 = (state_19762[(8)]);
var inst_19739 = (state_19762[(2)]);
var inst_19740 = (inst_19723 + (1));
var inst_19723__$1 = inst_19740;
var state_19762__$1 = (function (){var statearr_19814 = state_19762;
(statearr_19814[(14)] = inst_19739);

(statearr_19814[(8)] = inst_19723__$1);

return statearr_19814;
})();
var statearr_19815_21498 = state_19762__$1;
(statearr_19815_21498[(2)] = null);

(statearr_19815_21498[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19763 === (8))){
var inst_19744 = (state_19762[(2)]);
var state_19762__$1 = state_19762;
var statearr_19816_21499 = state_19762__$1;
(statearr_19816_21499[(2)] = inst_19744);

(statearr_19816_21499[(1)] = (5));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__17588__auto__ = null;
var cljs$core$async$state_machine__17588__auto____0 = (function (){
var statearr_19820 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_19820[(0)] = cljs$core$async$state_machine__17588__auto__);

(statearr_19820[(1)] = (1));

return statearr_19820;
});
var cljs$core$async$state_machine__17588__auto____1 = (function (state_19762){
while(true){
var ret_value__17589__auto__ = (function (){try{while(true){
var result__17590__auto__ = switch__17587__auto__(state_19762);
if(cljs.core.keyword_identical_QMARK_(result__17590__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__17590__auto__;
}
break;
}
}catch (e19821){var ex__17591__auto__ = e19821;
var statearr_19822_21500 = state_19762;
(statearr_19822_21500[(2)] = ex__17591__auto__);


if(cljs.core.seq((state_19762[(4)]))){
var statearr_19823_21501 = state_19762;
(statearr_19823_21501[(1)] = cljs.core.first((state_19762[(4)])));

} else {
throw ex__17591__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__17589__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__21507 = state_19762;
state_19762 = G__21507;
continue;
} else {
return ret_value__17589__auto__;
}
break;
}
});
cljs$core$async$state_machine__17588__auto__ = function(state_19762){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__17588__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__17588__auto____1.call(this,state_19762);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__17588__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__17588__auto____0;
cljs$core$async$state_machine__17588__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__17588__auto____1;
return cljs$core$async$state_machine__17588__auto__;
})()
})();
var state__17691__auto__ = (function (){var statearr_19824 = f__17690__auto__();
(statearr_19824[(6)] = c__17689__auto___21444);

return statearr_19824;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__17691__auto__);
}));

}

return out;
}));

(cljs.core.async.map.cljs$lang$maxFixedArity = 3);

/**
 * Takes a collection of source channels and returns a channel which
 *   contains all values taken from them. The returned channel will be
 *   unbuffered by default, or a buf-or-n can be supplied. The channel
 *   will close after all the source channels have closed.
 */
cljs.core.async.merge = (function cljs$core$async$merge(var_args){
var G__19827 = arguments.length;
switch (G__19827) {
case 1:
return cljs.core.async.merge.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.merge.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.merge.cljs$core$IFn$_invoke$arity$1 = (function (chs){
return cljs.core.async.merge.cljs$core$IFn$_invoke$arity$2(chs,null);
}));

(cljs.core.async.merge.cljs$core$IFn$_invoke$arity$2 = (function (chs,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__17689__auto___21512 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__17690__auto__ = (function (){var switch__17587__auto__ = (function (state_19875){
var state_val_19876 = (state_19875[(1)]);
if((state_val_19876 === (7))){
var inst_19840 = (state_19875[(7)]);
var inst_19839 = (state_19875[(8)]);
var inst_19839__$1 = (state_19875[(2)]);
var inst_19840__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_19839__$1,(0),null);
var inst_19841 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_19839__$1,(1),null);
var inst_19842 = (inst_19840__$1 == null);
var state_19875__$1 = (function (){var statearr_19883 = state_19875;
(statearr_19883[(7)] = inst_19840__$1);

(statearr_19883[(9)] = inst_19841);

(statearr_19883[(8)] = inst_19839__$1);

return statearr_19883;
})();
if(cljs.core.truth_(inst_19842)){
var statearr_19884_21517 = state_19875__$1;
(statearr_19884_21517[(1)] = (8));

} else {
var statearr_19885_21518 = state_19875__$1;
(statearr_19885_21518[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19876 === (1))){
var inst_19829 = cljs.core.vec(chs);
var inst_19830 = inst_19829;
var state_19875__$1 = (function (){var statearr_19900 = state_19875;
(statearr_19900[(10)] = inst_19830);

return statearr_19900;
})();
var statearr_19901_21519 = state_19875__$1;
(statearr_19901_21519[(2)] = null);

(statearr_19901_21519[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19876 === (4))){
var inst_19830 = (state_19875[(10)]);
var state_19875__$1 = state_19875;
return cljs.core.async.ioc_alts_BANG_(state_19875__$1,(7),inst_19830);
} else {
if((state_val_19876 === (6))){
var inst_19868 = (state_19875[(2)]);
var state_19875__$1 = state_19875;
var statearr_19909_21524 = state_19875__$1;
(statearr_19909_21524[(2)] = inst_19868);

(statearr_19909_21524[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19876 === (3))){
var inst_19873 = (state_19875[(2)]);
var state_19875__$1 = state_19875;
return cljs.core.async.impl.ioc_helpers.return_chan(state_19875__$1,inst_19873);
} else {
if((state_val_19876 === (2))){
var inst_19830 = (state_19875[(10)]);
var inst_19832 = cljs.core.count(inst_19830);
var inst_19833 = (inst_19832 > (0));
var state_19875__$1 = state_19875;
if(cljs.core.truth_(inst_19833)){
var statearr_19914_21526 = state_19875__$1;
(statearr_19914_21526[(1)] = (4));

} else {
var statearr_19915_21527 = state_19875__$1;
(statearr_19915_21527[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19876 === (11))){
var inst_19830 = (state_19875[(10)]);
var inst_19858 = (state_19875[(2)]);
var tmp19910 = inst_19830;
var inst_19830__$1 = tmp19910;
var state_19875__$1 = (function (){var statearr_19916 = state_19875;
(statearr_19916[(11)] = inst_19858);

(statearr_19916[(10)] = inst_19830__$1);

return statearr_19916;
})();
var statearr_19919_21528 = state_19875__$1;
(statearr_19919_21528[(2)] = null);

(statearr_19919_21528[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19876 === (9))){
var inst_19840 = (state_19875[(7)]);
var state_19875__$1 = state_19875;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_19875__$1,(11),out,inst_19840);
} else {
if((state_val_19876 === (5))){
var inst_19865 = cljs.core.async.close_BANG_(out);
var state_19875__$1 = state_19875;
var statearr_19921_21535 = state_19875__$1;
(statearr_19921_21535[(2)] = inst_19865);

(statearr_19921_21535[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19876 === (10))){
var inst_19861 = (state_19875[(2)]);
var state_19875__$1 = state_19875;
var statearr_19922_21538 = state_19875__$1;
(statearr_19922_21538[(2)] = inst_19861);

(statearr_19922_21538[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19876 === (8))){
var inst_19840 = (state_19875[(7)]);
var inst_19841 = (state_19875[(9)]);
var inst_19839 = (state_19875[(8)]);
var inst_19830 = (state_19875[(10)]);
var inst_19845 = (function (){var cs = inst_19830;
var vec__19835 = inst_19839;
var v = inst_19840;
var c = inst_19841;
return (function (p1__19825_SHARP_){
return cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(c,p1__19825_SHARP_);
});
})();
var inst_19854 = cljs.core.filterv(inst_19845,inst_19830);
var inst_19830__$1 = inst_19854;
var state_19875__$1 = (function (){var statearr_19923 = state_19875;
(statearr_19923[(10)] = inst_19830__$1);

return statearr_19923;
})();
var statearr_19924_21543 = state_19875__$1;
(statearr_19924_21543[(2)] = null);

(statearr_19924_21543[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__17588__auto__ = null;
var cljs$core$async$state_machine__17588__auto____0 = (function (){
var statearr_19925 = [null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_19925[(0)] = cljs$core$async$state_machine__17588__auto__);

(statearr_19925[(1)] = (1));

return statearr_19925;
});
var cljs$core$async$state_machine__17588__auto____1 = (function (state_19875){
while(true){
var ret_value__17589__auto__ = (function (){try{while(true){
var result__17590__auto__ = switch__17587__auto__(state_19875);
if(cljs.core.keyword_identical_QMARK_(result__17590__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__17590__auto__;
}
break;
}
}catch (e19926){var ex__17591__auto__ = e19926;
var statearr_19927_21552 = state_19875;
(statearr_19927_21552[(2)] = ex__17591__auto__);


if(cljs.core.seq((state_19875[(4)]))){
var statearr_19928_21553 = state_19875;
(statearr_19928_21553[(1)] = cljs.core.first((state_19875[(4)])));

} else {
throw ex__17591__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__17589__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__21554 = state_19875;
state_19875 = G__21554;
continue;
} else {
return ret_value__17589__auto__;
}
break;
}
});
cljs$core$async$state_machine__17588__auto__ = function(state_19875){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__17588__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__17588__auto____1.call(this,state_19875);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__17588__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__17588__auto____0;
cljs$core$async$state_machine__17588__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__17588__auto____1;
return cljs$core$async$state_machine__17588__auto__;
})()
})();
var state__17691__auto__ = (function (){var statearr_19932 = f__17690__auto__();
(statearr_19932[(6)] = c__17689__auto___21512);

return statearr_19932;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__17691__auto__);
}));


return out;
}));

(cljs.core.async.merge.cljs$lang$maxFixedArity = 2);

/**
 * Returns a channel containing the single (collection) result of the
 *   items taken from the channel conjoined to the supplied
 *   collection. ch must close before into produces a result.
 */
cljs.core.async.into = (function cljs$core$async$into(coll,ch){
return cljs.core.async.reduce(cljs.core.conj,coll,ch);
});
/**
 * Returns a channel that will return, at most, n items from ch. After n items
 * have been returned, or ch has been closed, the return chanel will close.
 * 
 *   The output channel is unbuffered by default, unless buf-or-n is given.
 */
cljs.core.async.take = (function cljs$core$async$take(var_args){
var G__19934 = arguments.length;
switch (G__19934) {
case 2:
return cljs.core.async.take.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.take.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.take.cljs$core$IFn$_invoke$arity$2 = (function (n,ch){
return cljs.core.async.take.cljs$core$IFn$_invoke$arity$3(n,ch,null);
}));

(cljs.core.async.take.cljs$core$IFn$_invoke$arity$3 = (function (n,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__17689__auto___21566 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__17690__auto__ = (function (){var switch__17587__auto__ = (function (state_19958){
var state_val_19959 = (state_19958[(1)]);
if((state_val_19959 === (7))){
var inst_19940 = (state_19958[(7)]);
var inst_19940__$1 = (state_19958[(2)]);
var inst_19941 = (inst_19940__$1 == null);
var inst_19942 = cljs.core.not(inst_19941);
var state_19958__$1 = (function (){var statearr_19960 = state_19958;
(statearr_19960[(7)] = inst_19940__$1);

return statearr_19960;
})();
if(inst_19942){
var statearr_19961_21573 = state_19958__$1;
(statearr_19961_21573[(1)] = (8));

} else {
var statearr_19962_21574 = state_19958__$1;
(statearr_19962_21574[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19959 === (1))){
var inst_19935 = (0);
var state_19958__$1 = (function (){var statearr_19963 = state_19958;
(statearr_19963[(8)] = inst_19935);

return statearr_19963;
})();
var statearr_19964_21575 = state_19958__$1;
(statearr_19964_21575[(2)] = null);

(statearr_19964_21575[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19959 === (4))){
var state_19958__$1 = state_19958;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_19958__$1,(7),ch);
} else {
if((state_val_19959 === (6))){
var inst_19953 = (state_19958[(2)]);
var state_19958__$1 = state_19958;
var statearr_19965_21577 = state_19958__$1;
(statearr_19965_21577[(2)] = inst_19953);

(statearr_19965_21577[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19959 === (3))){
var inst_19955 = (state_19958[(2)]);
var inst_19956 = cljs.core.async.close_BANG_(out);
var state_19958__$1 = (function (){var statearr_19966 = state_19958;
(statearr_19966[(9)] = inst_19955);

return statearr_19966;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_19958__$1,inst_19956);
} else {
if((state_val_19959 === (2))){
var inst_19935 = (state_19958[(8)]);
var inst_19937 = (inst_19935 < n);
var state_19958__$1 = state_19958;
if(cljs.core.truth_(inst_19937)){
var statearr_19967_21578 = state_19958__$1;
(statearr_19967_21578[(1)] = (4));

} else {
var statearr_19968_21579 = state_19958__$1;
(statearr_19968_21579[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19959 === (11))){
var inst_19935 = (state_19958[(8)]);
var inst_19945 = (state_19958[(2)]);
var inst_19946 = (inst_19935 + (1));
var inst_19935__$1 = inst_19946;
var state_19958__$1 = (function (){var statearr_19969 = state_19958;
(statearr_19969[(10)] = inst_19945);

(statearr_19969[(8)] = inst_19935__$1);

return statearr_19969;
})();
var statearr_19970_21580 = state_19958__$1;
(statearr_19970_21580[(2)] = null);

(statearr_19970_21580[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19959 === (9))){
var state_19958__$1 = state_19958;
var statearr_19971_21581 = state_19958__$1;
(statearr_19971_21581[(2)] = null);

(statearr_19971_21581[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19959 === (5))){
var state_19958__$1 = state_19958;
var statearr_19972_21586 = state_19958__$1;
(statearr_19972_21586[(2)] = null);

(statearr_19972_21586[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19959 === (10))){
var inst_19950 = (state_19958[(2)]);
var state_19958__$1 = state_19958;
var statearr_19976_21593 = state_19958__$1;
(statearr_19976_21593[(2)] = inst_19950);

(statearr_19976_21593[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19959 === (8))){
var inst_19940 = (state_19958[(7)]);
var state_19958__$1 = state_19958;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_19958__$1,(11),out,inst_19940);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__17588__auto__ = null;
var cljs$core$async$state_machine__17588__auto____0 = (function (){
var statearr_19977 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_19977[(0)] = cljs$core$async$state_machine__17588__auto__);

(statearr_19977[(1)] = (1));

return statearr_19977;
});
var cljs$core$async$state_machine__17588__auto____1 = (function (state_19958){
while(true){
var ret_value__17589__auto__ = (function (){try{while(true){
var result__17590__auto__ = switch__17587__auto__(state_19958);
if(cljs.core.keyword_identical_QMARK_(result__17590__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__17590__auto__;
}
break;
}
}catch (e19978){var ex__17591__auto__ = e19978;
var statearr_19979_21598 = state_19958;
(statearr_19979_21598[(2)] = ex__17591__auto__);


if(cljs.core.seq((state_19958[(4)]))){
var statearr_19980_21599 = state_19958;
(statearr_19980_21599[(1)] = cljs.core.first((state_19958[(4)])));

} else {
throw ex__17591__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__17589__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__21600 = state_19958;
state_19958 = G__21600;
continue;
} else {
return ret_value__17589__auto__;
}
break;
}
});
cljs$core$async$state_machine__17588__auto__ = function(state_19958){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__17588__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__17588__auto____1.call(this,state_19958);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__17588__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__17588__auto____0;
cljs$core$async$state_machine__17588__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__17588__auto____1;
return cljs$core$async$state_machine__17588__auto__;
})()
})();
var state__17691__auto__ = (function (){var statearr_19981 = f__17690__auto__();
(statearr_19981[(6)] = c__17689__auto___21566);

return statearr_19981;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__17691__auto__);
}));


return out;
}));

(cljs.core.async.take.cljs$lang$maxFixedArity = 3);


/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async19986 = (function (f,ch,meta19984,_,fn1,meta19987){
this.f = f;
this.ch = ch;
this.meta19984 = meta19984;
this._ = _;
this.fn1 = fn1;
this.meta19987 = meta19987;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async19986.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_19988,meta19987__$1){
var self__ = this;
var _19988__$1 = this;
return (new cljs.core.async.t_cljs$core$async19986(self__.f,self__.ch,self__.meta19984,self__._,self__.fn1,meta19987__$1));
}));

(cljs.core.async.t_cljs$core$async19986.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_19988){
var self__ = this;
var _19988__$1 = this;
return self__.meta19987;
}));

(cljs.core.async.t_cljs$core$async19986.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async19986.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
return cljs.core.async.impl.protocols.active_QMARK_(self__.fn1);
}));

(cljs.core.async.t_cljs$core$async19986.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async19986.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
var f1 = cljs.core.async.impl.protocols.commit(self__.fn1);
return (function (p1__19982_SHARP_){
var G__20000 = (((p1__19982_SHARP_ == null))?null:(self__.f.cljs$core$IFn$_invoke$arity$1 ? self__.f.cljs$core$IFn$_invoke$arity$1(p1__19982_SHARP_) : self__.f.call(null, p1__19982_SHARP_)));
return (f1.cljs$core$IFn$_invoke$arity$1 ? f1.cljs$core$IFn$_invoke$arity$1(G__20000) : f1.call(null, G__20000));
});
}));

(cljs.core.async.t_cljs$core$async19986.getBasis = (function (){
return new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta19984","meta19984",1385529243,null),cljs.core.with_meta(new cljs.core.Symbol(null,"_","_",-1201019570,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"tag","tag",-1290361223),new cljs.core.Symbol("cljs.core.async","t_cljs$core$async19983","cljs.core.async/t_cljs$core$async19983",-790621639,null)], null)),new cljs.core.Symbol(null,"fn1","fn1",895834444,null),new cljs.core.Symbol(null,"meta19987","meta19987",-1403458219,null)], null);
}));

(cljs.core.async.t_cljs$core$async19986.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async19986.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async19986");

(cljs.core.async.t_cljs$core$async19986.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async19986");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async19986.
 */
cljs.core.async.__GT_t_cljs$core$async19986 = (function cljs$core$async$__GT_t_cljs$core$async19986(f,ch,meta19984,_,fn1,meta19987){
return (new cljs.core.async.t_cljs$core$async19986(f,ch,meta19984,_,fn1,meta19987));
});



/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async19983 = (function (f,ch,meta19984){
this.f = f;
this.ch = ch;
this.meta19984 = meta19984;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async19983.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_19985,meta19984__$1){
var self__ = this;
var _19985__$1 = this;
return (new cljs.core.async.t_cljs$core$async19983(self__.f,self__.ch,meta19984__$1));
}));

(cljs.core.async.t_cljs$core$async19983.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_19985){
var self__ = this;
var _19985__$1 = this;
return self__.meta19984;
}));

(cljs.core.async.t_cljs$core$async19983.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async19983.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async19983.prototype.cljs$core$async$impl$protocols$Channel$closed_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.closed_QMARK_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async19983.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async19983.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
var ret = cljs.core.async.impl.protocols.take_BANG_(self__.ch,(new cljs.core.async.t_cljs$core$async19986(self__.f,self__.ch,self__.meta19984,___$1,fn1,cljs.core.PersistentArrayMap.EMPTY)));
if(cljs.core.truth_((function (){var and__5000__auto__ = ret;
if(cljs.core.truth_(and__5000__auto__)){
return (!((cljs.core.deref(ret) == null)));
} else {
return and__5000__auto__;
}
})())){
return cljs.core.async.impl.channels.box((function (){var G__20001 = cljs.core.deref(ret);
return (self__.f.cljs$core$IFn$_invoke$arity$1 ? self__.f.cljs$core$IFn$_invoke$arity$1(G__20001) : self__.f.call(null, G__20001));
})());
} else {
return ret;
}
}));

(cljs.core.async.t_cljs$core$async19983.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async19983.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.put_BANG_(self__.ch,val,fn1);
}));

(cljs.core.async.t_cljs$core$async19983.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta19984","meta19984",1385529243,null)], null);
}));

(cljs.core.async.t_cljs$core$async19983.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async19983.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async19983");

(cljs.core.async.t_cljs$core$async19983.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async19983");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async19983.
 */
cljs.core.async.__GT_t_cljs$core$async19983 = (function cljs$core$async$__GT_t_cljs$core$async19983(f,ch,meta19984){
return (new cljs.core.async.t_cljs$core$async19983(f,ch,meta19984));
});


/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.map_LT_ = (function cljs$core$async$map_LT_(f,ch){
return (new cljs.core.async.t_cljs$core$async19983(f,ch,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async20002 = (function (f,ch,meta20003){
this.f = f;
this.ch = ch;
this.meta20003 = meta20003;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async20002.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_20004,meta20003__$1){
var self__ = this;
var _20004__$1 = this;
return (new cljs.core.async.t_cljs$core$async20002(self__.f,self__.ch,meta20003__$1));
}));

(cljs.core.async.t_cljs$core$async20002.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_20004){
var self__ = this;
var _20004__$1 = this;
return self__.meta20003;
}));

(cljs.core.async.t_cljs$core$async20002.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async20002.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async20002.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async20002.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.take_BANG_(self__.ch,fn1);
}));

(cljs.core.async.t_cljs$core$async20002.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async20002.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.put_BANG_(self__.ch,(self__.f.cljs$core$IFn$_invoke$arity$1 ? self__.f.cljs$core$IFn$_invoke$arity$1(val) : self__.f.call(null, val)),fn1);
}));

(cljs.core.async.t_cljs$core$async20002.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta20003","meta20003",-950680646,null)], null);
}));

(cljs.core.async.t_cljs$core$async20002.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async20002.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async20002");

(cljs.core.async.t_cljs$core$async20002.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async20002");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async20002.
 */
cljs.core.async.__GT_t_cljs$core$async20002 = (function cljs$core$async$__GT_t_cljs$core$async20002(f,ch,meta20003){
return (new cljs.core.async.t_cljs$core$async20002(f,ch,meta20003));
});


/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.map_GT_ = (function cljs$core$async$map_GT_(f,ch){
return (new cljs.core.async.t_cljs$core$async20002(f,ch,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async20008 = (function (p,ch,meta20009){
this.p = p;
this.ch = ch;
this.meta20009 = meta20009;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async20008.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_20010,meta20009__$1){
var self__ = this;
var _20010__$1 = this;
return (new cljs.core.async.t_cljs$core$async20008(self__.p,self__.ch,meta20009__$1));
}));

(cljs.core.async.t_cljs$core$async20008.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_20010){
var self__ = this;
var _20010__$1 = this;
return self__.meta20009;
}));

(cljs.core.async.t_cljs$core$async20008.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async20008.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async20008.prototype.cljs$core$async$impl$protocols$Channel$closed_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.closed_QMARK_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async20008.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async20008.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.take_BANG_(self__.ch,fn1);
}));

(cljs.core.async.t_cljs$core$async20008.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async20008.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
if(cljs.core.truth_((self__.p.cljs$core$IFn$_invoke$arity$1 ? self__.p.cljs$core$IFn$_invoke$arity$1(val) : self__.p.call(null, val)))){
return cljs.core.async.impl.protocols.put_BANG_(self__.ch,val,fn1);
} else {
return cljs.core.async.impl.channels.box(cljs.core.not(cljs.core.async.impl.protocols.closed_QMARK_(self__.ch)));
}
}));

(cljs.core.async.t_cljs$core$async20008.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"p","p",1791580836,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta20009","meta20009",1213986832,null)], null);
}));

(cljs.core.async.t_cljs$core$async20008.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async20008.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async20008");

(cljs.core.async.t_cljs$core$async20008.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async20008");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async20008.
 */
cljs.core.async.__GT_t_cljs$core$async20008 = (function cljs$core$async$__GT_t_cljs$core$async20008(p,ch,meta20009){
return (new cljs.core.async.t_cljs$core$async20008(p,ch,meta20009));
});


/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.filter_GT_ = (function cljs$core$async$filter_GT_(p,ch){
return (new cljs.core.async.t_cljs$core$async20008(p,ch,cljs.core.PersistentArrayMap.EMPTY));
});
/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.remove_GT_ = (function cljs$core$async$remove_GT_(p,ch){
return cljs.core.async.filter_GT_(cljs.core.complement(p),ch);
});
/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.filter_LT_ = (function cljs$core$async$filter_LT_(var_args){
var G__20021 = arguments.length;
switch (G__20021) {
case 2:
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$2 = (function (p,ch){
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3(p,ch,null);
}));

(cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3 = (function (p,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__17689__auto___21648 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__17690__auto__ = (function (){var switch__17587__auto__ = (function (state_20053){
var state_val_20054 = (state_20053[(1)]);
if((state_val_20054 === (7))){
var inst_20046 = (state_20053[(2)]);
var state_20053__$1 = state_20053;
var statearr_20059_21650 = state_20053__$1;
(statearr_20059_21650[(2)] = inst_20046);

(statearr_20059_21650[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20054 === (1))){
var state_20053__$1 = state_20053;
var statearr_20060_21651 = state_20053__$1;
(statearr_20060_21651[(2)] = null);

(statearr_20060_21651[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20054 === (4))){
var inst_20029 = (state_20053[(7)]);
var inst_20029__$1 = (state_20053[(2)]);
var inst_20030 = (inst_20029__$1 == null);
var state_20053__$1 = (function (){var statearr_20064 = state_20053;
(statearr_20064[(7)] = inst_20029__$1);

return statearr_20064;
})();
if(cljs.core.truth_(inst_20030)){
var statearr_20065_21653 = state_20053__$1;
(statearr_20065_21653[(1)] = (5));

} else {
var statearr_20066_21654 = state_20053__$1;
(statearr_20066_21654[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20054 === (6))){
var inst_20029 = (state_20053[(7)]);
var inst_20034 = (p.cljs$core$IFn$_invoke$arity$1 ? p.cljs$core$IFn$_invoke$arity$1(inst_20029) : p.call(null, inst_20029));
var state_20053__$1 = state_20053;
if(cljs.core.truth_(inst_20034)){
var statearr_20067_21655 = state_20053__$1;
(statearr_20067_21655[(1)] = (8));

} else {
var statearr_20068_21657 = state_20053__$1;
(statearr_20068_21657[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20054 === (3))){
var inst_20048 = (state_20053[(2)]);
var state_20053__$1 = state_20053;
return cljs.core.async.impl.ioc_helpers.return_chan(state_20053__$1,inst_20048);
} else {
if((state_val_20054 === (2))){
var state_20053__$1 = state_20053;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_20053__$1,(4),ch);
} else {
if((state_val_20054 === (11))){
var inst_20040 = (state_20053[(2)]);
var state_20053__$1 = state_20053;
var statearr_20069_21659 = state_20053__$1;
(statearr_20069_21659[(2)] = inst_20040);

(statearr_20069_21659[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20054 === (9))){
var state_20053__$1 = state_20053;
var statearr_20076_21660 = state_20053__$1;
(statearr_20076_21660[(2)] = null);

(statearr_20076_21660[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20054 === (5))){
var inst_20032 = cljs.core.async.close_BANG_(out);
var state_20053__$1 = state_20053;
var statearr_20077_21661 = state_20053__$1;
(statearr_20077_21661[(2)] = inst_20032);

(statearr_20077_21661[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20054 === (10))){
var inst_20043 = (state_20053[(2)]);
var state_20053__$1 = (function (){var statearr_20078 = state_20053;
(statearr_20078[(8)] = inst_20043);

return statearr_20078;
})();
var statearr_20079_21662 = state_20053__$1;
(statearr_20079_21662[(2)] = null);

(statearr_20079_21662[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20054 === (8))){
var inst_20029 = (state_20053[(7)]);
var state_20053__$1 = state_20053;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_20053__$1,(11),out,inst_20029);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__17588__auto__ = null;
var cljs$core$async$state_machine__17588__auto____0 = (function (){
var statearr_20080 = [null,null,null,null,null,null,null,null,null];
(statearr_20080[(0)] = cljs$core$async$state_machine__17588__auto__);

(statearr_20080[(1)] = (1));

return statearr_20080;
});
var cljs$core$async$state_machine__17588__auto____1 = (function (state_20053){
while(true){
var ret_value__17589__auto__ = (function (){try{while(true){
var result__17590__auto__ = switch__17587__auto__(state_20053);
if(cljs.core.keyword_identical_QMARK_(result__17590__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__17590__auto__;
}
break;
}
}catch (e20081){var ex__17591__auto__ = e20081;
var statearr_20082_21663 = state_20053;
(statearr_20082_21663[(2)] = ex__17591__auto__);


if(cljs.core.seq((state_20053[(4)]))){
var statearr_20083_21664 = state_20053;
(statearr_20083_21664[(1)] = cljs.core.first((state_20053[(4)])));

} else {
throw ex__17591__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__17589__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__21665 = state_20053;
state_20053 = G__21665;
continue;
} else {
return ret_value__17589__auto__;
}
break;
}
});
cljs$core$async$state_machine__17588__auto__ = function(state_20053){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__17588__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__17588__auto____1.call(this,state_20053);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__17588__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__17588__auto____0;
cljs$core$async$state_machine__17588__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__17588__auto____1;
return cljs$core$async$state_machine__17588__auto__;
})()
})();
var state__17691__auto__ = (function (){var statearr_20087 = f__17690__auto__();
(statearr_20087[(6)] = c__17689__auto___21648);

return statearr_20087;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__17691__auto__);
}));


return out;
}));

(cljs.core.async.filter_LT_.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.remove_LT_ = (function cljs$core$async$remove_LT_(var_args){
var G__20089 = arguments.length;
switch (G__20089) {
case 2:
return cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$2 = (function (p,ch){
return cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$3(p,ch,null);
}));

(cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$3 = (function (p,ch,buf_or_n){
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3(cljs.core.complement(p),ch,buf_or_n);
}));

(cljs.core.async.remove_LT_.cljs$lang$maxFixedArity = 3);

cljs.core.async.mapcat_STAR_ = (function cljs$core$async$mapcat_STAR_(f,in$,out){
var c__17689__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__17690__auto__ = (function (){var switch__17587__auto__ = (function (state_20183){
var state_val_20184 = (state_20183[(1)]);
if((state_val_20184 === (7))){
var inst_20179 = (state_20183[(2)]);
var state_20183__$1 = state_20183;
var statearr_20195_21672 = state_20183__$1;
(statearr_20195_21672[(2)] = inst_20179);

(statearr_20195_21672[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20184 === (20))){
var inst_20133 = (state_20183[(7)]);
var inst_20144 = (state_20183[(2)]);
var inst_20158 = cljs.core.next(inst_20133);
var inst_20113 = inst_20158;
var inst_20114 = null;
var inst_20115 = (0);
var inst_20116 = (0);
var state_20183__$1 = (function (){var statearr_20203 = state_20183;
(statearr_20203[(8)] = inst_20115);

(statearr_20203[(9)] = inst_20113);

(statearr_20203[(10)] = inst_20114);

(statearr_20203[(11)] = inst_20116);

(statearr_20203[(12)] = inst_20144);

return statearr_20203;
})();
var statearr_20204_21673 = state_20183__$1;
(statearr_20204_21673[(2)] = null);

(statearr_20204_21673[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20184 === (1))){
var state_20183__$1 = state_20183;
var statearr_20207_21674 = state_20183__$1;
(statearr_20207_21674[(2)] = null);

(statearr_20207_21674[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20184 === (4))){
var inst_20098 = (state_20183[(13)]);
var inst_20098__$1 = (state_20183[(2)]);
var inst_20099 = (inst_20098__$1 == null);
var state_20183__$1 = (function (){var statearr_20208 = state_20183;
(statearr_20208[(13)] = inst_20098__$1);

return statearr_20208;
})();
if(cljs.core.truth_(inst_20099)){
var statearr_20209_21675 = state_20183__$1;
(statearr_20209_21675[(1)] = (5));

} else {
var statearr_20210_21676 = state_20183__$1;
(statearr_20210_21676[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20184 === (15))){
var state_20183__$1 = state_20183;
var statearr_20214_21677 = state_20183__$1;
(statearr_20214_21677[(2)] = null);

(statearr_20214_21677[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20184 === (21))){
var state_20183__$1 = state_20183;
var statearr_20215_21678 = state_20183__$1;
(statearr_20215_21678[(2)] = null);

(statearr_20215_21678[(1)] = (23));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20184 === (13))){
var inst_20115 = (state_20183[(8)]);
var inst_20113 = (state_20183[(9)]);
var inst_20114 = (state_20183[(10)]);
var inst_20116 = (state_20183[(11)]);
var inst_20126 = (state_20183[(2)]);
var inst_20127 = (inst_20116 + (1));
var tmp20211 = inst_20115;
var tmp20212 = inst_20113;
var tmp20213 = inst_20114;
var inst_20113__$1 = tmp20212;
var inst_20114__$1 = tmp20213;
var inst_20115__$1 = tmp20211;
var inst_20116__$1 = inst_20127;
var state_20183__$1 = (function (){var statearr_20216 = state_20183;
(statearr_20216[(8)] = inst_20115__$1);

(statearr_20216[(9)] = inst_20113__$1);

(statearr_20216[(14)] = inst_20126);

(statearr_20216[(10)] = inst_20114__$1);

(statearr_20216[(11)] = inst_20116__$1);

return statearr_20216;
})();
var statearr_20217_21680 = state_20183__$1;
(statearr_20217_21680[(2)] = null);

(statearr_20217_21680[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20184 === (22))){
var state_20183__$1 = state_20183;
var statearr_20218_21681 = state_20183__$1;
(statearr_20218_21681[(2)] = null);

(statearr_20218_21681[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20184 === (6))){
var inst_20098 = (state_20183[(13)]);
var inst_20110 = (f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(inst_20098) : f.call(null, inst_20098));
var inst_20111 = cljs.core.seq(inst_20110);
var inst_20113 = inst_20111;
var inst_20114 = null;
var inst_20115 = (0);
var inst_20116 = (0);
var state_20183__$1 = (function (){var statearr_20231 = state_20183;
(statearr_20231[(8)] = inst_20115);

(statearr_20231[(9)] = inst_20113);

(statearr_20231[(10)] = inst_20114);

(statearr_20231[(11)] = inst_20116);

return statearr_20231;
})();
var statearr_20232_21682 = state_20183__$1;
(statearr_20232_21682[(2)] = null);

(statearr_20232_21682[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20184 === (17))){
var inst_20133 = (state_20183[(7)]);
var inst_20137 = cljs.core.chunk_first(inst_20133);
var inst_20138 = cljs.core.chunk_rest(inst_20133);
var inst_20139 = cljs.core.count(inst_20137);
var inst_20113 = inst_20138;
var inst_20114 = inst_20137;
var inst_20115 = inst_20139;
var inst_20116 = (0);
var state_20183__$1 = (function (){var statearr_20233 = state_20183;
(statearr_20233[(8)] = inst_20115);

(statearr_20233[(9)] = inst_20113);

(statearr_20233[(10)] = inst_20114);

(statearr_20233[(11)] = inst_20116);

return statearr_20233;
})();
var statearr_20234_21683 = state_20183__$1;
(statearr_20234_21683[(2)] = null);

(statearr_20234_21683[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20184 === (3))){
var inst_20181 = (state_20183[(2)]);
var state_20183__$1 = state_20183;
return cljs.core.async.impl.ioc_helpers.return_chan(state_20183__$1,inst_20181);
} else {
if((state_val_20184 === (12))){
var inst_20166 = (state_20183[(2)]);
var state_20183__$1 = state_20183;
var statearr_20235_21685 = state_20183__$1;
(statearr_20235_21685[(2)] = inst_20166);

(statearr_20235_21685[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20184 === (2))){
var state_20183__$1 = state_20183;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_20183__$1,(4),in$);
} else {
if((state_val_20184 === (23))){
var inst_20177 = (state_20183[(2)]);
var state_20183__$1 = state_20183;
var statearr_20236_21686 = state_20183__$1;
(statearr_20236_21686[(2)] = inst_20177);

(statearr_20236_21686[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20184 === (19))){
var inst_20161 = (state_20183[(2)]);
var state_20183__$1 = state_20183;
var statearr_20237_21687 = state_20183__$1;
(statearr_20237_21687[(2)] = inst_20161);

(statearr_20237_21687[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20184 === (11))){
var inst_20133 = (state_20183[(7)]);
var inst_20113 = (state_20183[(9)]);
var inst_20133__$1 = cljs.core.seq(inst_20113);
var state_20183__$1 = (function (){var statearr_20238 = state_20183;
(statearr_20238[(7)] = inst_20133__$1);

return statearr_20238;
})();
if(inst_20133__$1){
var statearr_20239_21688 = state_20183__$1;
(statearr_20239_21688[(1)] = (14));

} else {
var statearr_20240_21689 = state_20183__$1;
(statearr_20240_21689[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20184 === (9))){
var inst_20168 = (state_20183[(2)]);
var inst_20172 = cljs.core.async.impl.protocols.closed_QMARK_(out);
var state_20183__$1 = (function (){var statearr_20241 = state_20183;
(statearr_20241[(15)] = inst_20168);

return statearr_20241;
})();
if(cljs.core.truth_(inst_20172)){
var statearr_20242_21691 = state_20183__$1;
(statearr_20242_21691[(1)] = (21));

} else {
var statearr_20243_21692 = state_20183__$1;
(statearr_20243_21692[(1)] = (22));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20184 === (5))){
var inst_20101 = cljs.core.async.close_BANG_(out);
var state_20183__$1 = state_20183;
var statearr_20244_21693 = state_20183__$1;
(statearr_20244_21693[(2)] = inst_20101);

(statearr_20244_21693[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20184 === (14))){
var inst_20133 = (state_20183[(7)]);
var inst_20135 = cljs.core.chunked_seq_QMARK_(inst_20133);
var state_20183__$1 = state_20183;
if(inst_20135){
var statearr_20245_21694 = state_20183__$1;
(statearr_20245_21694[(1)] = (17));

} else {
var statearr_20246_21696 = state_20183__$1;
(statearr_20246_21696[(1)] = (18));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20184 === (16))){
var inst_20164 = (state_20183[(2)]);
var state_20183__$1 = state_20183;
var statearr_20247_21697 = state_20183__$1;
(statearr_20247_21697[(2)] = inst_20164);

(statearr_20247_21697[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20184 === (10))){
var inst_20114 = (state_20183[(10)]);
var inst_20116 = (state_20183[(11)]);
var inst_20124 = cljs.core._nth(inst_20114,inst_20116);
var state_20183__$1 = state_20183;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_20183__$1,(13),out,inst_20124);
} else {
if((state_val_20184 === (18))){
var inst_20133 = (state_20183[(7)]);
var inst_20142 = cljs.core.first(inst_20133);
var state_20183__$1 = state_20183;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_20183__$1,(20),out,inst_20142);
} else {
if((state_val_20184 === (8))){
var inst_20115 = (state_20183[(8)]);
var inst_20116 = (state_20183[(11)]);
var inst_20121 = (inst_20116 < inst_20115);
var inst_20122 = inst_20121;
var state_20183__$1 = state_20183;
if(cljs.core.truth_(inst_20122)){
var statearr_20251_21705 = state_20183__$1;
(statearr_20251_21705[(1)] = (10));

} else {
var statearr_20256_21706 = state_20183__$1;
(statearr_20256_21706[(1)] = (11));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$mapcat_STAR__$_state_machine__17588__auto__ = null;
var cljs$core$async$mapcat_STAR__$_state_machine__17588__auto____0 = (function (){
var statearr_20263 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_20263[(0)] = cljs$core$async$mapcat_STAR__$_state_machine__17588__auto__);

(statearr_20263[(1)] = (1));

return statearr_20263;
});
var cljs$core$async$mapcat_STAR__$_state_machine__17588__auto____1 = (function (state_20183){
while(true){
var ret_value__17589__auto__ = (function (){try{while(true){
var result__17590__auto__ = switch__17587__auto__(state_20183);
if(cljs.core.keyword_identical_QMARK_(result__17590__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__17590__auto__;
}
break;
}
}catch (e20267){var ex__17591__auto__ = e20267;
var statearr_20268_21713 = state_20183;
(statearr_20268_21713[(2)] = ex__17591__auto__);


if(cljs.core.seq((state_20183[(4)]))){
var statearr_20269_21714 = state_20183;
(statearr_20269_21714[(1)] = cljs.core.first((state_20183[(4)])));

} else {
throw ex__17591__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__17589__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__21719 = state_20183;
state_20183 = G__21719;
continue;
} else {
return ret_value__17589__auto__;
}
break;
}
});
cljs$core$async$mapcat_STAR__$_state_machine__17588__auto__ = function(state_20183){
switch(arguments.length){
case 0:
return cljs$core$async$mapcat_STAR__$_state_machine__17588__auto____0.call(this);
case 1:
return cljs$core$async$mapcat_STAR__$_state_machine__17588__auto____1.call(this,state_20183);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mapcat_STAR__$_state_machine__17588__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mapcat_STAR__$_state_machine__17588__auto____0;
cljs$core$async$mapcat_STAR__$_state_machine__17588__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mapcat_STAR__$_state_machine__17588__auto____1;
return cljs$core$async$mapcat_STAR__$_state_machine__17588__auto__;
})()
})();
var state__17691__auto__ = (function (){var statearr_20272 = f__17690__auto__();
(statearr_20272[(6)] = c__17689__auto__);

return statearr_20272;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__17691__auto__);
}));

return c__17689__auto__;
});
/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.mapcat_LT_ = (function cljs$core$async$mapcat_LT_(var_args){
var G__20274 = arguments.length;
switch (G__20274) {
case 2:
return cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$2 = (function (f,in$){
return cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$3(f,in$,null);
}));

(cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$3 = (function (f,in$,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
cljs.core.async.mapcat_STAR_(f,in$,out);

return out;
}));

(cljs.core.async.mapcat_LT_.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.mapcat_GT_ = (function cljs$core$async$mapcat_GT_(var_args){
var G__20287 = arguments.length;
switch (G__20287) {
case 2:
return cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$2 = (function (f,out){
return cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$3(f,out,null);
}));

(cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$3 = (function (f,out,buf_or_n){
var in$ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
cljs.core.async.mapcat_STAR_(f,in$,out);

return in$;
}));

(cljs.core.async.mapcat_GT_.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.unique = (function cljs$core$async$unique(var_args){
var G__20289 = arguments.length;
switch (G__20289) {
case 1:
return cljs.core.async.unique.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.unique.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.unique.cljs$core$IFn$_invoke$arity$1 = (function (ch){
return cljs.core.async.unique.cljs$core$IFn$_invoke$arity$2(ch,null);
}));

(cljs.core.async.unique.cljs$core$IFn$_invoke$arity$2 = (function (ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__17689__auto___21734 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__17690__auto__ = (function (){var switch__17587__auto__ = (function (state_20321){
var state_val_20322 = (state_20321[(1)]);
if((state_val_20322 === (7))){
var inst_20316 = (state_20321[(2)]);
var state_20321__$1 = state_20321;
var statearr_20323_21739 = state_20321__$1;
(statearr_20323_21739[(2)] = inst_20316);

(statearr_20323_21739[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20322 === (1))){
var inst_20298 = null;
var state_20321__$1 = (function (){var statearr_20324 = state_20321;
(statearr_20324[(7)] = inst_20298);

return statearr_20324;
})();
var statearr_20325_21740 = state_20321__$1;
(statearr_20325_21740[(2)] = null);

(statearr_20325_21740[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20322 === (4))){
var inst_20301 = (state_20321[(8)]);
var inst_20301__$1 = (state_20321[(2)]);
var inst_20302 = (inst_20301__$1 == null);
var inst_20303 = cljs.core.not(inst_20302);
var state_20321__$1 = (function (){var statearr_20326 = state_20321;
(statearr_20326[(8)] = inst_20301__$1);

return statearr_20326;
})();
if(inst_20303){
var statearr_20327_21744 = state_20321__$1;
(statearr_20327_21744[(1)] = (5));

} else {
var statearr_20337_21745 = state_20321__$1;
(statearr_20337_21745[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20322 === (6))){
var state_20321__$1 = state_20321;
var statearr_20338_21746 = state_20321__$1;
(statearr_20338_21746[(2)] = null);

(statearr_20338_21746[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20322 === (3))){
var inst_20318 = (state_20321[(2)]);
var inst_20319 = cljs.core.async.close_BANG_(out);
var state_20321__$1 = (function (){var statearr_20339 = state_20321;
(statearr_20339[(9)] = inst_20318);

return statearr_20339;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_20321__$1,inst_20319);
} else {
if((state_val_20322 === (2))){
var state_20321__$1 = state_20321;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_20321__$1,(4),ch);
} else {
if((state_val_20322 === (11))){
var inst_20301 = (state_20321[(8)]);
var inst_20310 = (state_20321[(2)]);
var inst_20298 = inst_20301;
var state_20321__$1 = (function (){var statearr_20340 = state_20321;
(statearr_20340[(10)] = inst_20310);

(statearr_20340[(7)] = inst_20298);

return statearr_20340;
})();
var statearr_20341_21749 = state_20321__$1;
(statearr_20341_21749[(2)] = null);

(statearr_20341_21749[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20322 === (9))){
var inst_20301 = (state_20321[(8)]);
var state_20321__$1 = state_20321;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_20321__$1,(11),out,inst_20301);
} else {
if((state_val_20322 === (5))){
var inst_20301 = (state_20321[(8)]);
var inst_20298 = (state_20321[(7)]);
var inst_20305 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_20301,inst_20298);
var state_20321__$1 = state_20321;
if(inst_20305){
var statearr_20343_21750 = state_20321__$1;
(statearr_20343_21750[(1)] = (8));

} else {
var statearr_20344_21751 = state_20321__$1;
(statearr_20344_21751[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20322 === (10))){
var inst_20313 = (state_20321[(2)]);
var state_20321__$1 = state_20321;
var statearr_20345_21752 = state_20321__$1;
(statearr_20345_21752[(2)] = inst_20313);

(statearr_20345_21752[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20322 === (8))){
var inst_20298 = (state_20321[(7)]);
var tmp20342 = inst_20298;
var inst_20298__$1 = tmp20342;
var state_20321__$1 = (function (){var statearr_20346 = state_20321;
(statearr_20346[(7)] = inst_20298__$1);

return statearr_20346;
})();
var statearr_20348_21756 = state_20321__$1;
(statearr_20348_21756[(2)] = null);

(statearr_20348_21756[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__17588__auto__ = null;
var cljs$core$async$state_machine__17588__auto____0 = (function (){
var statearr_20350 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_20350[(0)] = cljs$core$async$state_machine__17588__auto__);

(statearr_20350[(1)] = (1));

return statearr_20350;
});
var cljs$core$async$state_machine__17588__auto____1 = (function (state_20321){
while(true){
var ret_value__17589__auto__ = (function (){try{while(true){
var result__17590__auto__ = switch__17587__auto__(state_20321);
if(cljs.core.keyword_identical_QMARK_(result__17590__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__17590__auto__;
}
break;
}
}catch (e20354){var ex__17591__auto__ = e20354;
var statearr_20355_21757 = state_20321;
(statearr_20355_21757[(2)] = ex__17591__auto__);


if(cljs.core.seq((state_20321[(4)]))){
var statearr_20357_21758 = state_20321;
(statearr_20357_21758[(1)] = cljs.core.first((state_20321[(4)])));

} else {
throw ex__17591__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__17589__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__21759 = state_20321;
state_20321 = G__21759;
continue;
} else {
return ret_value__17589__auto__;
}
break;
}
});
cljs$core$async$state_machine__17588__auto__ = function(state_20321){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__17588__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__17588__auto____1.call(this,state_20321);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__17588__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__17588__auto____0;
cljs$core$async$state_machine__17588__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__17588__auto____1;
return cljs$core$async$state_machine__17588__auto__;
})()
})();
var state__17691__auto__ = (function (){var statearr_20358 = f__17690__auto__();
(statearr_20358[(6)] = c__17689__auto___21734);

return statearr_20358;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__17691__auto__);
}));


return out;
}));

(cljs.core.async.unique.cljs$lang$maxFixedArity = 2);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.partition = (function cljs$core$async$partition(var_args){
var G__20363 = arguments.length;
switch (G__20363) {
case 2:
return cljs.core.async.partition.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.partition.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.partition.cljs$core$IFn$_invoke$arity$2 = (function (n,ch){
return cljs.core.async.partition.cljs$core$IFn$_invoke$arity$3(n,ch,null);
}));

(cljs.core.async.partition.cljs$core$IFn$_invoke$arity$3 = (function (n,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__17689__auto___21761 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__17690__auto__ = (function (){var switch__17587__auto__ = (function (state_20420){
var state_val_20421 = (state_20420[(1)]);
if((state_val_20421 === (7))){
var inst_20416 = (state_20420[(2)]);
var state_20420__$1 = state_20420;
var statearr_20422_21763 = state_20420__$1;
(statearr_20422_21763[(2)] = inst_20416);

(statearr_20422_21763[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20421 === (1))){
var inst_20376 = (new Array(n));
var inst_20377 = inst_20376;
var inst_20378 = (0);
var state_20420__$1 = (function (){var statearr_20431 = state_20420;
(statearr_20431[(7)] = inst_20377);

(statearr_20431[(8)] = inst_20378);

return statearr_20431;
})();
var statearr_20432_21764 = state_20420__$1;
(statearr_20432_21764[(2)] = null);

(statearr_20432_21764[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20421 === (4))){
var inst_20381 = (state_20420[(9)]);
var inst_20381__$1 = (state_20420[(2)]);
var inst_20382 = (inst_20381__$1 == null);
var inst_20383 = cljs.core.not(inst_20382);
var state_20420__$1 = (function (){var statearr_20434 = state_20420;
(statearr_20434[(9)] = inst_20381__$1);

return statearr_20434;
})();
if(inst_20383){
var statearr_20435_21765 = state_20420__$1;
(statearr_20435_21765[(1)] = (5));

} else {
var statearr_20437_21766 = state_20420__$1;
(statearr_20437_21766[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20421 === (15))){
var inst_20410 = (state_20420[(2)]);
var state_20420__$1 = state_20420;
var statearr_20438_21776 = state_20420__$1;
(statearr_20438_21776[(2)] = inst_20410);

(statearr_20438_21776[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20421 === (13))){
var state_20420__$1 = state_20420;
var statearr_20439_21778 = state_20420__$1;
(statearr_20439_21778[(2)] = null);

(statearr_20439_21778[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20421 === (6))){
var inst_20378 = (state_20420[(8)]);
var inst_20406 = (inst_20378 > (0));
var state_20420__$1 = state_20420;
if(cljs.core.truth_(inst_20406)){
var statearr_20440_21779 = state_20420__$1;
(statearr_20440_21779[(1)] = (12));

} else {
var statearr_20441_21780 = state_20420__$1;
(statearr_20441_21780[(1)] = (13));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20421 === (3))){
var inst_20418 = (state_20420[(2)]);
var state_20420__$1 = state_20420;
return cljs.core.async.impl.ioc_helpers.return_chan(state_20420__$1,inst_20418);
} else {
if((state_val_20421 === (12))){
var inst_20377 = (state_20420[(7)]);
var inst_20408 = cljs.core.vec(inst_20377);
var state_20420__$1 = state_20420;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_20420__$1,(15),out,inst_20408);
} else {
if((state_val_20421 === (2))){
var state_20420__$1 = state_20420;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_20420__$1,(4),ch);
} else {
if((state_val_20421 === (11))){
var inst_20400 = (state_20420[(2)]);
var inst_20401 = (new Array(n));
var inst_20377 = inst_20401;
var inst_20378 = (0);
var state_20420__$1 = (function (){var statearr_20442 = state_20420;
(statearr_20442[(7)] = inst_20377);

(statearr_20442[(8)] = inst_20378);

(statearr_20442[(10)] = inst_20400);

return statearr_20442;
})();
var statearr_20443_21785 = state_20420__$1;
(statearr_20443_21785[(2)] = null);

(statearr_20443_21785[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20421 === (9))){
var inst_20377 = (state_20420[(7)]);
var inst_20398 = cljs.core.vec(inst_20377);
var state_20420__$1 = state_20420;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_20420__$1,(11),out,inst_20398);
} else {
if((state_val_20421 === (5))){
var inst_20387 = (state_20420[(11)]);
var inst_20377 = (state_20420[(7)]);
var inst_20378 = (state_20420[(8)]);
var inst_20381 = (state_20420[(9)]);
var inst_20385 = (inst_20377[inst_20378] = inst_20381);
var inst_20387__$1 = (inst_20378 + (1));
var inst_20394 = (inst_20387__$1 < n);
var state_20420__$1 = (function (){var statearr_20454 = state_20420;
(statearr_20454[(12)] = inst_20385);

(statearr_20454[(11)] = inst_20387__$1);

return statearr_20454;
})();
if(cljs.core.truth_(inst_20394)){
var statearr_20456_21786 = state_20420__$1;
(statearr_20456_21786[(1)] = (8));

} else {
var statearr_20457_21787 = state_20420__$1;
(statearr_20457_21787[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20421 === (14))){
var inst_20413 = (state_20420[(2)]);
var inst_20414 = cljs.core.async.close_BANG_(out);
var state_20420__$1 = (function (){var statearr_20472 = state_20420;
(statearr_20472[(13)] = inst_20413);

return statearr_20472;
})();
var statearr_20473_21788 = state_20420__$1;
(statearr_20473_21788[(2)] = inst_20414);

(statearr_20473_21788[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20421 === (10))){
var inst_20404 = (state_20420[(2)]);
var state_20420__$1 = state_20420;
var statearr_20474_21790 = state_20420__$1;
(statearr_20474_21790[(2)] = inst_20404);

(statearr_20474_21790[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20421 === (8))){
var inst_20387 = (state_20420[(11)]);
var inst_20377 = (state_20420[(7)]);
var tmp20458 = inst_20377;
var inst_20377__$1 = tmp20458;
var inst_20378 = inst_20387;
var state_20420__$1 = (function (){var statearr_20482 = state_20420;
(statearr_20482[(7)] = inst_20377__$1);

(statearr_20482[(8)] = inst_20378);

return statearr_20482;
})();
var statearr_20483_21791 = state_20420__$1;
(statearr_20483_21791[(2)] = null);

(statearr_20483_21791[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__17588__auto__ = null;
var cljs$core$async$state_machine__17588__auto____0 = (function (){
var statearr_20492 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_20492[(0)] = cljs$core$async$state_machine__17588__auto__);

(statearr_20492[(1)] = (1));

return statearr_20492;
});
var cljs$core$async$state_machine__17588__auto____1 = (function (state_20420){
while(true){
var ret_value__17589__auto__ = (function (){try{while(true){
var result__17590__auto__ = switch__17587__auto__(state_20420);
if(cljs.core.keyword_identical_QMARK_(result__17590__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__17590__auto__;
}
break;
}
}catch (e20496){var ex__17591__auto__ = e20496;
var statearr_20497_21792 = state_20420;
(statearr_20497_21792[(2)] = ex__17591__auto__);


if(cljs.core.seq((state_20420[(4)]))){
var statearr_20498_21793 = state_20420;
(statearr_20498_21793[(1)] = cljs.core.first((state_20420[(4)])));

} else {
throw ex__17591__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__17589__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__21794 = state_20420;
state_20420 = G__21794;
continue;
} else {
return ret_value__17589__auto__;
}
break;
}
});
cljs$core$async$state_machine__17588__auto__ = function(state_20420){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__17588__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__17588__auto____1.call(this,state_20420);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__17588__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__17588__auto____0;
cljs$core$async$state_machine__17588__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__17588__auto____1;
return cljs$core$async$state_machine__17588__auto__;
})()
})();
var state__17691__auto__ = (function (){var statearr_20499 = f__17690__auto__();
(statearr_20499[(6)] = c__17689__auto___21761);

return statearr_20499;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__17691__auto__);
}));


return out;
}));

(cljs.core.async.partition.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.partition_by = (function cljs$core$async$partition_by(var_args){
var G__20506 = arguments.length;
switch (G__20506) {
case 2:
return cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$2 = (function (f,ch){
return cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$3(f,ch,null);
}));

(cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$3 = (function (f,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__17689__auto___21796 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__17690__auto__ = (function (){var switch__17587__auto__ = (function (state_20568){
var state_val_20569 = (state_20568[(1)]);
if((state_val_20569 === (7))){
var inst_20562 = (state_20568[(2)]);
var state_20568__$1 = state_20568;
var statearr_20580_21797 = state_20568__$1;
(statearr_20580_21797[(2)] = inst_20562);

(statearr_20580_21797[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20569 === (1))){
var inst_20518 = [];
var inst_20519 = inst_20518;
var inst_20520 = new cljs.core.Keyword("cljs.core.async","nothing","cljs.core.async/nothing",-69252123);
var state_20568__$1 = (function (){var statearr_20583 = state_20568;
(statearr_20583[(7)] = inst_20520);

(statearr_20583[(8)] = inst_20519);

return statearr_20583;
})();
var statearr_20584_21798 = state_20568__$1;
(statearr_20584_21798[(2)] = null);

(statearr_20584_21798[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20569 === (4))){
var inst_20524 = (state_20568[(9)]);
var inst_20524__$1 = (state_20568[(2)]);
var inst_20528 = (inst_20524__$1 == null);
var inst_20529 = cljs.core.not(inst_20528);
var state_20568__$1 = (function (){var statearr_20597 = state_20568;
(statearr_20597[(9)] = inst_20524__$1);

return statearr_20597;
})();
if(inst_20529){
var statearr_20599_21799 = state_20568__$1;
(statearr_20599_21799[(1)] = (5));

} else {
var statearr_20600_21800 = state_20568__$1;
(statearr_20600_21800[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20569 === (15))){
var inst_20519 = (state_20568[(8)]);
var inst_20554 = cljs.core.vec(inst_20519);
var state_20568__$1 = state_20568;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_20568__$1,(18),out,inst_20554);
} else {
if((state_val_20569 === (13))){
var inst_20549 = (state_20568[(2)]);
var state_20568__$1 = state_20568;
var statearr_20602_21801 = state_20568__$1;
(statearr_20602_21801[(2)] = inst_20549);

(statearr_20602_21801[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20569 === (6))){
var inst_20519 = (state_20568[(8)]);
var inst_20551 = inst_20519.length;
var inst_20552 = (inst_20551 > (0));
var state_20568__$1 = state_20568;
if(cljs.core.truth_(inst_20552)){
var statearr_20603_21811 = state_20568__$1;
(statearr_20603_21811[(1)] = (15));

} else {
var statearr_20604_21812 = state_20568__$1;
(statearr_20604_21812[(1)] = (16));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20569 === (17))){
var inst_20559 = (state_20568[(2)]);
var inst_20560 = cljs.core.async.close_BANG_(out);
var state_20568__$1 = (function (){var statearr_20605 = state_20568;
(statearr_20605[(10)] = inst_20559);

return statearr_20605;
})();
var statearr_20606_21813 = state_20568__$1;
(statearr_20606_21813[(2)] = inst_20560);

(statearr_20606_21813[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20569 === (3))){
var inst_20564 = (state_20568[(2)]);
var state_20568__$1 = state_20568;
return cljs.core.async.impl.ioc_helpers.return_chan(state_20568__$1,inst_20564);
} else {
if((state_val_20569 === (12))){
var inst_20519 = (state_20568[(8)]);
var inst_20542 = cljs.core.vec(inst_20519);
var state_20568__$1 = state_20568;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_20568__$1,(14),out,inst_20542);
} else {
if((state_val_20569 === (2))){
var state_20568__$1 = state_20568;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_20568__$1,(4),ch);
} else {
if((state_val_20569 === (11))){
var inst_20524 = (state_20568[(9)]);
var inst_20531 = (state_20568[(11)]);
var inst_20519 = (state_20568[(8)]);
var inst_20539 = inst_20519.push(inst_20524);
var tmp20607 = inst_20519;
var inst_20519__$1 = tmp20607;
var inst_20520 = inst_20531;
var state_20568__$1 = (function (){var statearr_20608 = state_20568;
(statearr_20608[(7)] = inst_20520);

(statearr_20608[(12)] = inst_20539);

(statearr_20608[(8)] = inst_20519__$1);

return statearr_20608;
})();
var statearr_20609_21818 = state_20568__$1;
(statearr_20609_21818[(2)] = null);

(statearr_20609_21818[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20569 === (9))){
var inst_20520 = (state_20568[(7)]);
var inst_20535 = cljs.core.keyword_identical_QMARK_(inst_20520,new cljs.core.Keyword("cljs.core.async","nothing","cljs.core.async/nothing",-69252123));
var state_20568__$1 = state_20568;
var statearr_20610_21819 = state_20568__$1;
(statearr_20610_21819[(2)] = inst_20535);

(statearr_20610_21819[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20569 === (5))){
var inst_20524 = (state_20568[(9)]);
var inst_20520 = (state_20568[(7)]);
var inst_20531 = (state_20568[(11)]);
var inst_20532 = (state_20568[(13)]);
var inst_20531__$1 = (f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(inst_20524) : f.call(null, inst_20524));
var inst_20532__$1 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_20531__$1,inst_20520);
var state_20568__$1 = (function (){var statearr_20611 = state_20568;
(statearr_20611[(11)] = inst_20531__$1);

(statearr_20611[(13)] = inst_20532__$1);

return statearr_20611;
})();
if(inst_20532__$1){
var statearr_20612_21820 = state_20568__$1;
(statearr_20612_21820[(1)] = (8));

} else {
var statearr_20613_21822 = state_20568__$1;
(statearr_20613_21822[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20569 === (14))){
var inst_20524 = (state_20568[(9)]);
var inst_20531 = (state_20568[(11)]);
var inst_20544 = (state_20568[(2)]);
var inst_20545 = [];
var inst_20546 = inst_20545.push(inst_20524);
var inst_20519 = inst_20545;
var inst_20520 = inst_20531;
var state_20568__$1 = (function (){var statearr_20614 = state_20568;
(statearr_20614[(14)] = inst_20546);

(statearr_20614[(7)] = inst_20520);

(statearr_20614[(8)] = inst_20519);

(statearr_20614[(15)] = inst_20544);

return statearr_20614;
})();
var statearr_20615_21830 = state_20568__$1;
(statearr_20615_21830[(2)] = null);

(statearr_20615_21830[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20569 === (16))){
var state_20568__$1 = state_20568;
var statearr_20616_21831 = state_20568__$1;
(statearr_20616_21831[(2)] = null);

(statearr_20616_21831[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20569 === (10))){
var inst_20537 = (state_20568[(2)]);
var state_20568__$1 = state_20568;
if(cljs.core.truth_(inst_20537)){
var statearr_20617_21832 = state_20568__$1;
(statearr_20617_21832[(1)] = (11));

} else {
var statearr_20618_21833 = state_20568__$1;
(statearr_20618_21833[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20569 === (18))){
var inst_20556 = (state_20568[(2)]);
var state_20568__$1 = state_20568;
var statearr_20619_21834 = state_20568__$1;
(statearr_20619_21834[(2)] = inst_20556);

(statearr_20619_21834[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_20569 === (8))){
var inst_20532 = (state_20568[(13)]);
var state_20568__$1 = state_20568;
var statearr_20620_21835 = state_20568__$1;
(statearr_20620_21835[(2)] = inst_20532);

(statearr_20620_21835[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__17588__auto__ = null;
var cljs$core$async$state_machine__17588__auto____0 = (function (){
var statearr_20624 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_20624[(0)] = cljs$core$async$state_machine__17588__auto__);

(statearr_20624[(1)] = (1));

return statearr_20624;
});
var cljs$core$async$state_machine__17588__auto____1 = (function (state_20568){
while(true){
var ret_value__17589__auto__ = (function (){try{while(true){
var result__17590__auto__ = switch__17587__auto__(state_20568);
if(cljs.core.keyword_identical_QMARK_(result__17590__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__17590__auto__;
}
break;
}
}catch (e20629){var ex__17591__auto__ = e20629;
var statearr_20630_21837 = state_20568;
(statearr_20630_21837[(2)] = ex__17591__auto__);


if(cljs.core.seq((state_20568[(4)]))){
var statearr_20631_21842 = state_20568;
(statearr_20631_21842[(1)] = cljs.core.first((state_20568[(4)])));

} else {
throw ex__17591__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__17589__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__21850 = state_20568;
state_20568 = G__21850;
continue;
} else {
return ret_value__17589__auto__;
}
break;
}
});
cljs$core$async$state_machine__17588__auto__ = function(state_20568){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__17588__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__17588__auto____1.call(this,state_20568);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__17588__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__17588__auto____0;
cljs$core$async$state_machine__17588__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__17588__auto____1;
return cljs$core$async$state_machine__17588__auto__;
})()
})();
var state__17691__auto__ = (function (){var statearr_20636 = f__17690__auto__();
(statearr_20636[(6)] = c__17689__auto___21796);

return statearr_20636;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__17691__auto__);
}));


return out;
}));

(cljs.core.async.partition_by.cljs$lang$maxFixedArity = 3);


//# sourceMappingURL=cljs.core.async.js.map
