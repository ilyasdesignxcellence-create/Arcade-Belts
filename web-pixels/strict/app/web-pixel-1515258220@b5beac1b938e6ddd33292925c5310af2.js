(() => {
    var dt = Object.create;
    var Y = Object.defineProperty,
        mt = Object.defineProperties,
        pt = Object.getOwnPropertyDescriptor,
        ft = Object.getOwnPropertyDescriptors,
        _t = Object.getOwnPropertyNames,
        z = Object.getOwnPropertySymbols,
        Et = Object.getPrototypeOf,
        J = Object.prototype.hasOwnProperty,
        ht = Object.prototype.propertyIsEnumerable;
    var Z = (e, t, a) => t in e ? Y(e, t, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: a
        }) : e[t] = a,
        v = (e, t) => {
            for (var a in t || (t = {})) J.call(t, a) && Z(e, a, t[a]);
            if (z)
                for (var a of z(t)) ht.call(t, a) && Z(e, a, t[a]);
            return e
        },
        O = (e, t) => mt(e, ft(t));
    var Ct = (e, t) => () => (t || e((t = {
        exports: {}
    }).exports, t), t.exports);
    var wt = (e, t, a, n) => {
        if (t && typeof t == "object" || typeof t == "function")
            for (let i of _t(t)) !J.call(e, i) && i !== a && Y(e, i, {
                get: () => t[i],
                enumerable: !(n = pt(t, i)) || n.enumerable
            });
        return e
    };
    var yt = (e, t, a) => (a = e != null ? dt(Et(e)) : {}, wt(t || !e || !e.__esModule ? Y(a, "default", {
        value: e,
        enumerable: !0
    }) : a, e));
    var u = (e, t, a) => new Promise((n, i) => {
        var o = s => {
                try {
                    r(a.next(s))
                } catch (d) {
                    i(d)
                }
            },
            c = s => {
                try {
                    r(a.throw(s))
                } catch (d) {
                    i(d)
                }
            },
            r = s => s.done ? n(s.value) : Promise.resolve(s.value).then(o, c);
        r((a = a.apply(e, t)).next())
    });
    var ot = Ct(W => {
        var Q = "redo.concierge_treatment",
            tt = "redo.expanded_warranty_treatment",
            Tt = "redo.anonymous_shopper_id",
            gt = "redo.anonymous_shopify_session_id",
            vt = "redo.customer_email",
            Ot = "redo.customer_phone",
            kt = "redo.concierge-conversation-id",
            St = "concierge_treatment_id";

        function bt(e) {
            return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e
        }

        function It(e, t) {
            for (var a, n = -1, i = e.length; ++n < i;) {
                var o = t(e[n]);
                o !== void 0 && (a = a === void 0 ? o : a + o)
            }
            return a
        }
        var At = It;

        function Dt(e) {
            return e
        }
        var Pt = Dt,
            Rt = At,
            Mt = Pt;

        function $t(e) {
            return e && e.length ? Rt(e, Mt) : 0
        }
        var Nt = $t,
            Ut = bt(Nt);

        function Lt(e) {
            let t = Object.entries(e);
            return (a, n) => t.every(([i, o]) => o(a[i], n[i]))
        }
        var Vt = (e, t) => !e.localeCompare(t, void 0, {
                sensitivity: "accent"
            }),
            $, P;

        function M(e, t, a) {
            if (e.has(t)) return e.get(t);
            let n = a();
            return e.set(t, n), n
        }
        var N = class {
            constructor(t) {
                this.map = t
            }
            get(t) {
                var a;
                return (a = this.map.get(t)) != null ? a : 0
            }
            increment(t, a = 1) {
                var i;
                let n = new Map(this.map);
                return a += (i = n.get(t)) != null ? i : 0, a ? n.set(t, a) : n.delete(t), new $(n)
            }
            sum() {
                return Ut([...this.map.values()])
            }[Symbol.iterator]() {
                return this.map[Symbol.iterator]()
            }
            static empty() {
                return this.EMPTY
            }
            static fromEntries(t) {
                return new $(new Map(t))
            }
            static fromObject(t) {
                return this.fromEntries(Object.entries(t))
            }
            static of (...t) {
                return new $(new Map(t))
            }
        };
        $ = N;
        N.EMPTY = new $(new Map);
        var R = class {
            constructor(t) {
                this.map = t
            }
            get size() {
                return this.map.size
            }
            delete(t) {
                let a = new Map(this.map);
                return a.delete(t), new P(a)
            }
            entries() {
                return this.map.entries()
            }
            get(t) {
                return this.map.get(t)
            }
            keys() {
                return this.map.keys()
            }
            set(t, a) {
                let n = new Map(this.map);
                return n.set(t, a), new P(n)
            }
            forEach(t) {
                for (let [a, n] of this.map.entries()) t(n, a, this.map)
            }
            toMap() {
                return new Map(this.map)
            }
            values() {
                return this.map.values()
            }[Symbol.iterator]() {
                return this.map[Symbol.iterator]()
            }
            static empty() {
                return this.EMPTY
            }
            static fromEntries(t) {
                return new P(new Map(t))
            }
            static fromObject(t) {
                return this.fromEntries(Object.entries(t))
            }
            static of (...t) {
                return new P(new Map(t))
            }
        };
        P = R;
        R.EMPTY = new P(new Map);
        var Wt = "WebPixel::Render",
            Gt = e => shopify.extend(Wt, e),
            B = (e, t, a, n) => {
                let i = 36e5 * a,
                    c = {
                        value: t,
                        expiry: new Date().getTime() + i
                    };
                n.setItem(e, JSON.stringify(c))
            },
            g = (e, t) => u(null, null, function*() {
                let a = yield t.getItem(e);
                if (!a) return null;
                let n = JSON.parse(a);
                return new Date().getTime() > n.expiry ? null : n.value
            });
        var et = /; *([!#$%&'*+.^_`|~0-9A-Za-z-]+) *= *("(?:[\u000b\u0020\u0021\u0023-\u005b\u005d-\u007e\u0080-\u00ff]|\\[\u000b\u0020-\u00ff])*"|[!#$%&'*+.^_`|~0-9A-Za-z-]+) */g,
            Kt = /^[\u000b\u0020-\u007e\u0080-\u00ff]+$/,
            nt = /^[!#$%&'*+.^_`|~0-9A-Za-z-]+$/,
            Yt = /\\([\u000b\u0020-\u00ff])/g,
            jt = /([\\"])/g,
            rt = /^[!#$%&'*+.^_`|~0-9A-Za-z-]+\/[!#$%&'*+.^_`|~0-9A-Za-z-]+$/,
            Ht = Ft,
            xt = qt;

        function Ft(e) {
            if (!e || typeof e != "object") throw new TypeError("argument obj is required");
            var t = e.parameters,
                a = e.type;
            if (!a || !rt.test(a)) throw new TypeError("invalid type");
            var n = a;
            if (t && typeof t == "object")
                for (var i, o = Object.keys(t).sort(), c = 0; c < o.length; c++) {
                    if (i = o[c], !nt.test(i)) throw new TypeError("invalid parameter name");
                    n += "; " + i + "=" + Xt(t[i])
                }
            return n
        }

        function qt(e) {
            if (!e) throw new TypeError("argument string is required");
            var t = typeof e == "object" ? Bt(e) : e;
            if (typeof t != "string") throw new TypeError("argument string is required to be a string");
            var a = t.indexOf(";"),
                n = a !== -1 ? t.slice(0, a).trim() : t.trim();
            if (!rt.test(n)) throw new TypeError("invalid media type");
            var i = new zt(n.toLowerCase());
            if (a !== -1) {
                var o, c, r;
                for (et.lastIndex = a; c = et.exec(t);) {
                    if (c.index !== a) throw new TypeError("invalid parameter format");
                    a += c[0].length, o = c[1].toLowerCase(), r = c[2], r.charCodeAt(0) === 34 && (r = r.slice(1, -1), r.indexOf("\\") !== -1 && (r = r.replace(Yt, "$1"))), i.parameters[o] = r
                }
                if (a !== t.length) throw new TypeError("invalid parameter format")
            }
            return i
        }

        function Bt(e) {
            var t;
            if (typeof e.getHeader == "function" ? t = e.getHeader("content-type") : typeof e.headers == "object" && (t = e.headers && e.headers["content-type"]), typeof t != "string") throw new TypeError("content-type header is missing from object");
            return t
        }

        function Xt(e) {
            var t = String(e);
            if (nt.test(t)) return t;
            if (t.length > 0 && !Kt.test(t)) throw new TypeError("invalid parameter value");
            return '"' + t.replace(jt, "\\$1") + '"'
        }

        function zt(e) {
            this.parameters = Object.create(null), this.type = e
        }
        var X, H = class {
                constructor(t) {
                    this.value = t
                }
                subtype(t) {
                    return new U(this.value, t)
                }
                toString() {
                    return this.value
                }
            },
            x = class {
                constructor(t) {
                    this.value = t
                }
                toString() {
                    return this.value
                }
                static fromString(t) {
                    if (/[ \x00-\x0f()<>@,;:\\"/[\]?=]/.test(t)) throw new Error("Invalid character in attribute");
                    return new this(t.toLowerCase())
                }
            },
            D = class {
                constructor(t) {
                    this.values = t
                }* entries() {
                    for (let [t, a] of this.values) yield [new x(t), a]
                }
                get(t) {
                    return this.values.get(t.value)
                }
                set(t, a) {
                    return new X(a !== void 0 ? this.values.set(t.value, a) : this.values.delete(t.value))
                }
            };
        X = D;
        D.EMPTY = new X(R.empty());
        var U = class e {
                constructor(t, a, n = D.EMPTY) {
                    this.type = t, this.subtype = a, this.parameters = n
                }
                withParameters(t = D.EMPTY) {
                    return new e(this.type, this.subtype, t)
                }
                toString() {
                    return Ht({
                        type: `${this.type}/${this.subtype}`,
                        parameters: Object.fromEntries([...this.parameters.entries()].map(([t, a]) => [String(t), a]))
                    })
                }
                static parse(t) {
                    let a = xt(t);
                    return new this(...a.type.split("/"), new D(R.fromEntries(Object.entries(a.parameters))))
                }
            },
            F = class {
                constructor(t) {
                    this.name = t
                }
                toString() {
                    return this.name
                }
            },
            Zt = new F("POST"),
            L = class {
                constructor(t) {
                    this.value = t
                }
                normalized() {
                    return this.value.toLowerCase()
                }
                toString() {
                    return this.value
                }
            };
        L.equal = Lt({
            value: Vt
        });
        var q = class {
            constructor(t, a) {
                this.name = t, this.format = a
            }
            read(t) {
                return this.format.read(t.getValues(this.name))
            } of (t) {
                return {
                    name: this.name,
                    values: this.format.write(t)
                }
            }
        };

        function Jt(e) {
            return {
                read([t]) {
                    return t !== void 0 ? e.read(t) : void 0
                },
                write(t) {
                    return t !== void 0 ? [e.write(t)] : []
                }
            }
        }
        var Qt = {
                read(e) {
                    return U.parse(e)
                },
                write(e) {
                    return e.toString()
                }
            },
            te = new q(new L("Content-Type"), Jt(Qt)),
            G = new H("application");
        G.subtype("octet-stream");
        G.subtype("postscript");
        var ee = G.subtype("json");
        G.subtype("x-www-form-urlencoded");

        function k(e, t) {
            return u(this, null, function*() {
                return yield fetch(e, {
                    method: Zt.name,
                    body: JSON.stringify(t),
                    headers: {
                        [String(te.name)]: String(ee)
                    },
                    keepalive: !0
                })
            })
        }
        var V = ["page_viewed", "product_added_to_cart", "cart_viewed", "checkout_started"];

        function ae({
            browser: e,
            baseRequestUrl: t,
            widgetId: a
        }) {
            function n() {
                return u(this, null, function*() {
                    let r = yield g("redo_treatment_id", e.localStorage);
                    for (; !r;) yield new Promise(s => setTimeout(s, 500)), r = yield g("redo_treatment_id", e.localStorage);
                    return r
                })
            }

            function i(r) {
                return u(this, null, function*() {
                    if (yield g(`redo_${r.name}`, e.localStorage)) return;
                    B(`redo_${r.name}`, !0, 2, e.localStorage);
                    let s = {
                        event_name: r.name,
                        treatment_id: yield n()
                    };
                    yield k(`${t}/${a}/treatment-data/basic-event`, s)
                })
            }

            function o(r) {
                return u(this, null, function*() {
                    var h, f, _;
                    let s = r.data.checkout,
                        d = s.lineItems,
                        p = "",
                        E = 0;
                    for (let m of d)((h = m.variant) == null ? void 0 : h.product.vendor) === "re:do" ? p = (f = m.variant) == null ? void 0 : f.product.id : E += m.quantity;
                    let T = {
                        event_name: r.name,
                        treatment_id: yield n(), checkout_details: {
                            total_price: s.totalPrice.amount,
                            subtotal_price: s.subtotalPrice.amount,
                            country: (_ = s.shippingAddress) == null ? void 0 : _.country,
                            num_merchant_items_purchased: E,
                            redo_product_id: p
                        }
                    };
                    yield k(`${t}/${a}/treatment-data/completed-checkout`, T), yield Promise.all(V.map(m => e.localStorage.removeItem(`redo_${m}`)))
                })
            }
            let c = {};
            for (let r of V) c[r] = i;
            return c.checkout_completed = o, c
        }

        function ne({
            browser: e,
            baseRequestUrl: t,
            widgetId: a
        }) {
            function n() {
                return u(this, null, function*() {
                    let r = yield g(Q, e.localStorage);
                    for (; !r;) yield new Promise(s => setTimeout(s, 500)), r = yield g(Q, e.localStorage);
                    return r.id
                })
            }

            function i(r) {
                return u(this, null, function*() {
                    if (yield g(`redo_${r.name}_concierge`, e.localStorage)) return;
                    let s = {
                        event_name: r.name,
                        treatment_id: yield n()
                    };
                    B(`redo_${r.name}_concierge`, !0, 2, e.localStorage), yield k(`${t}/${a}/treatment-data/basic-event`, s)
                })
            }

            function o(r) {
                return u(this, null, function*() {
                    var h, f, _;
                    let s = r.data.checkout,
                        d = s.lineItems,
                        p = "",
                        E = 0;
                    for (let m of d)((h = m.variant) == null ? void 0 : h.product.vendor) === "re:do" ? p = (f = m.variant) == null ? void 0 : f.product.id : E += m.quantity;
                    let T = {
                        event_name: r.name,
                        treatment_id: yield n(), checkout_details: {
                            total_price: s.totalPrice.amount,
                            subtotal_price: s.subtotalPrice.amount,
                            country: (_ = s.shippingAddress) == null ? void 0 : _.country,
                            num_merchant_items_purchased: E,
                            redo_product_id: p
                        }
                    };
                    yield k(`${t}/${a}/treatment-data/completed-checkout`, T), yield Promise.all(V.map(m => e.localStorage.removeItem(`redo_${m}_concierge`)))
                })
            }
            let c = {};
            for (let r of V) c[r] = i;
            return c.checkout_completed = o, c
        }
        var l;
        (function(e) {
            e.PRODUCT_ADDED_TO_CART = "product_added_to_cart", e.PRODUCT_REMOVED_FROM_CART = "product_removed_from_cart", e.PRODUCT_VIEWED = "product_viewed", e.CHECKOUT_STARTED = "checkout_started", e.CHECKOUT_COMPLETED = "checkout_completed", e.CHECKOUT_CONTACT_INFO_SUBMITTED = "checkout_contact_info_submitted", e.PAGE_VIEWED = "page_viewed", e.COLLECTION_VIEWED = "collection_viewed"
        })(l || (l = {}));
        var re = [l.PRODUCT_ADDED_TO_CART, l.PRODUCT_REMOVED_FROM_CART, l.PRODUCT_VIEWED, l.CHECKOUT_STARTED, l.CHECKOUT_CONTACT_INFO_SUBMITTED, l.CHECKOUT_COMPLETED, l.PAGE_VIEWED, l.COLLECTION_VIEWED];

        function oe({
            init: e,
            baseRequestUrl: t,
            widgetId: a,
            browser: n
        }) {
            let i = {
                    [l.PRODUCT_VIEWED]: me({
                        init: e,
                        baseRequestUrl: t,
                        widgetId: a,
                        browser: n
                    }),
                    [l.PRODUCT_ADDED_TO_CART]: pe({
                        init: e,
                        baseRequestUrl: t,
                        widgetId: a,
                        browser: n
                    }),
                    [l.CHECKOUT_STARTED]: le({
                        init: e,
                        baseRequestUrl: t,
                        widgetId: a,
                        browser: n
                    }),
                    [l.CHECKOUT_COMPLETED]: de({
                        init: e,
                        baseRequestUrl: t,
                        widgetId: a,
                        browser: n
                    }),
                    [l.PAGE_VIEWED]: ce({
                        init: e,
                        baseRequestUrl: t,
                        widgetId: a,
                        browser: n
                    }),
                    [l.COLLECTION_VIEWED]: ie({
                        init: e,
                        baseRequestUrl: t,
                        widgetId: a,
                        browser: n
                    }),
                    [l.CHECKOUT_CONTACT_INFO_SUBMITTED]: se({
                        init: e,
                        baseRequestUrl: t,
                        widgetId: a,
                        browser: n
                    }),
                    [l.PRODUCT_REMOVED_FROM_CART]: ue({
                        init: e,
                        baseRequestUrl: t,
                        widgetId: a,
                        browser: n
                    })
                },
                o = new Map;
            for (let c of re) {
                let r = i[c];
                r && o.set(c, r)
            }
            return o
        }

        function S(e, t, a) {
            return u(this, null, function*() {
                yield k(`${t}/${a}/customer-event`, e)
            })
        }

        function ce({
            init: e,
            baseRequestUrl: t,
            widgetId: a,
            browser: n
        }) {
            function i(o) {
                return u(this, null, function*() {
                    var E, T, h;
                    let c = yield b({
                        init: e,
                        browser: n
                    });
                    if (!c) return;
                    let r = yield I(n), s, d;
                    if ((h = (T = (E = o.context) == null ? void 0 : E.document) == null ? void 0 : T.location) != null && h.href) {
                        let f = new URL(o.context.document.location.href);
                        s = `${f.origin}${f.pathname}`, d = f.href
                    }
                    let p = O(v({}, c), {
                        sessionId: r,
                        eventName: l.PAGE_VIEWED,
                        eventId: o.id,
                        timestamp: o.timestamp,
                        urlWithoutParams: s,
                        urlWithParams: d
                    });
                    yield S(p, t, a)
                })
            }
            return i
        }

        function ie({
            init: e,
            baseRequestUrl: t,
            widgetId: a,
            browser: n
        }) {
            function i(o) {
                return u(this, null, function*() {
                    let c = yield b({
                        init: e,
                        browser: n
                    });
                    if (!c) return;
                    let r = yield I(n), s = O(v({}, c), {
                        sessionId: r,
                        eventName: l.COLLECTION_VIEWED,
                        eventId: o.id,
                        collection: {
                            id: o.data.collection.id,
                            title: o.data.collection.title
                        },
                        timestamp: o.timestamp
                    });
                    yield S(s, t, a)
                })
            }
            return i
        }

        function se({
            init: e,
            baseRequestUrl: t,
            widgetId: a,
            browser: n
        }) {
            function i(o) {
                return u(this, null, function*() {
                    let c = yield b({
                        init: e,
                        browser: n
                    });
                    if (!c) return;
                    let r = yield I(n), s = O(v({}, c), {
                        sessionId: r,
                        eventName: l.CHECKOUT_CONTACT_INFO_SUBMITTED,
                        eventId: o.id,
                        checkout: o.data.checkout,
                        timestamp: o.timestamp
                    });
                    yield S(s, t, a)
                })
            }
            return i
        }

        function ue({
            init: e,
            baseRequestUrl: t,
            widgetId: a,
            browser: n
        }) {
            function i(o) {
                return u(this, null, function*() {
                    let c = yield b({
                        init: e,
                        browser: n
                    });
                    if (!c) return;
                    let r = yield I(n), s = e.data.cart, d = O(v({}, c), {
                        sessionId: r,
                        eventName: l.PRODUCT_REMOVED_FROM_CART,
                        eventId: o.id,
                        cart: s,
                        cartLine: o.data.cartLine,
                        timestamp: o.timestamp
                    });
                    yield S(d, t, a)
                })
            }
            return i
        }

        function le({
            init: e,
            baseRequestUrl: t,
            widgetId: a,
            browser: n
        }) {
            function i(o) {
                return u(this, null, function*() {
                    let c = yield b({
                        init: e,
                        browser: n
                    });
                    if (!c) return;
                    let r = yield I(n), s = e.data.cart, d = O(v({}, c), {
                        sessionId: r,
                        eventName: l.CHECKOUT_STARTED,
                        eventId: o.id,
                        checkout: o.data.checkout,
                        timestamp: o.timestamp,
                        cart: s
                    });
                    yield S(d, t, a)
                })
            }
            return i
        }

        function de({
            init: e,
            baseRequestUrl: t,
            widgetId: a,
            browser: n
        }) {
            function i(o) {
                return u(this, null, function*() {
                    let c = yield b({
                        init: e,
                        browser: n
                    });
                    if (!c) return;
                    let r = yield I(n), s = O(v({}, c), {
                        sessionId: r,
                        eventName: l.CHECKOUT_COMPLETED,
                        eventId: o.id,
                        checkout: o.data.checkout,
                        timestamp: o.timestamp
                    });
                    yield S(s, t, a)
                })
            }
            return i
        }

        function me({
            init: e,
            baseRequestUrl: t,
            widgetId: a,
            browser: n
        }) {
            function i(o) {
                return u(this, null, function*() {
                    let c = yield b({
                        init: e,
                        browser: n
                    });
                    if (!c) return;
                    let r = yield I(n), s = e.data.cart ? {
                        id: e.data.cart.id
                    } : null, d = O(v({}, c), {
                        sessionId: r,
                        eventName: l.PRODUCT_VIEWED,
                        eventId: o.id,
                        productVariant: o.data.productVariant,
                        cart: s,
                        timestamp: o.timestamp
                    });
                    yield S(d, t, a)
                })
            }
            return i
        }

        function pe({
            init: e,
            baseRequestUrl: t,
            widgetId: a,
            browser: n
        }) {
            function i(o) {
                return u(this, null, function*() {
                    let c = yield b({
                        init: e,
                        browser: n
                    });
                    if (!c) return;
                    let r = yield I(n), s = e.data.cart, d = O(v({}, c), {
                        sessionId: r,
                        eventName: l.PRODUCT_ADDED_TO_CART,
                        eventId: o.id,
                        cartLine: o.data.cartLine,
                        cart: s,
                        timestamp: o.timestamp
                    });
                    yield S(d, t, a)
                })
            }
            return i
        }

        function b(a) {
            return u(this, arguments, function*({
                init: e,
                browser: t
            }) {
                var c;
                let n = yield fe(t), i = yield _e(t), o = yield Ee(t);
                if (e.data.customer || n || i || o) return {
                    customer: (c = e.data.customer) != null ? c : null,
                    anonymousId: n || void 0,
                    customerEmail: i,
                    customerPhone: o
                }
            })
        }

        function fe(e) {
            return u(this, null, function*() {
                return K(e, Tt)
            })
        }

        function _e(e) {
            return u(this, null, function*() {
                return K(e, vt)
            })
        }

        function Ee(e) {
            return u(this, null, function*() {
                return K(e, Ot)
            })
        }

        function I(e) {
            return u(this, null, function*() {
                return K(e, gt)
            })
        }

        function K(e, t) {
            return u(this, null, function*() {
                let a = 0;
                for (; a < 3;) {
                    let n = yield e.localStorage.getItem(t);
                    if (n) return n;
                    yield new Promise(i => setTimeout(i, 500)), a++
                }
            })
        }
        var at = ["page_viewed"];

        function j(e) {
            return `redo_${e}_expanded_warranty`
        }

        function he({
            browser: e,
            baseRequestUrl: t,
            widgetId: a
        }) {
            function n() {
                return u(this, null, function*() {
                    let r = yield g(tt, e.localStorage);
                    for (; !r;) yield new Promise(s => setTimeout(s, 500)), r = yield g(tt, e.localStorage);
                    return r._id
                })
            }

            function i(r) {
                return u(this, null, function*() {
                    if (yield g(j(r.name), e.localStorage)) return;
                    B(j(r.name), !0, 2, e.localStorage);
                    let s = {
                        event_name: r.name,
                        treatment_id: yield n()
                    };
                    yield k(`${t}/${a}/treatment-data/basic-event`, s)
                })
            }

            function o(r) {
                return u(this, null, function*() {
                    var h, f, _;
                    let s = r.data.checkout,
                        d = s.lineItems,
                        p = "",
                        E = 0;
                    for (let m of d)((h = m.variant) == null ? void 0 : h.product.vendor) === "re:do" ? p = (f = m.variant) == null ? void 0 : f.product.id : E += m.quantity;
                    let T = {
                        event_name: r.name,
                        treatment_id: yield n(), checkout_details: {
                            total_price: s.totalPrice.amount,
                            subtotal_price: s.subtotalPrice.amount,
                            country: (_ = s.shippingAddress) == null ? void 0 : _.country,
                            num_merchant_items_purchased: E,
                            redo_product_id: p
                        }
                    };
                    yield k(`${t}/${a}/treatment-data/completed-checkout`, T), yield Promise.all(at.map(m => e.localStorage.removeItem(j(m))))
                })
            }
            let c = {};
            for (let r of at) c[r] = i;
            return c.checkout_completed = o, c
        }

        function Ce({
            browser: e,
            baseRequestUrl: t,
            widgetId: a
        }) {
            function n() {
                return u(this, null, function*() {
                    return yield g(kt, e.localStorage)
                })
            }

            function i(o) {
                return u(this, null, function*() {
                    var c;
                    try {
                        let r = o.data.checkout,
                            s = ((c = r.order) == null ? void 0 : c.id) || r.token,
                            d = yield n();
                        if (s && d) {
                            let p = {
                                orderId: s,
                                conversationId: d,
                                timestamp: new Date().toISOString()
                            };
                            yield k(`${t}/${a}/storefront-sales-ai-attribution`, p)
                        }
                    } catch (r) {
                        console.error("Error processing storefront sales AI attribution:", r)
                    }
                })
            }
            return {
                checkout_completed: i
            }
        }
        Gt(i => u(null, [i], function*({
            analytics: e,
            browser: t,
            settings: a,
            init: n
        }) {
            let o = a.base_request_url,
                c = a.widget_id,
                r = a.baseRequestUrl,
                s = a.widgetId,
                d = a.splitEnabled === "true",
                p = a.customerAccountsEnabled === "true",
                E = a.marketingEnabled === "true",
                T = a.expandedWarrantyEnabled === "true",
                h = a.storefrontSalesAIEnabled === "true",
                f = a.conversionEnabled === "true",
                _ = r || o,
                m = s || c,
                ct = new URLSearchParams(n.context.window.location.search).has(St),
                it = a.conciergeSplitEnabled === "true" && !ct,
                st = d || !!o,
                A = new Map;
            if (st) {
                let w = ae({
                    browser: t,
                    baseRequestUrl: _,
                    widgetId: m
                });
                for (let [C, y] of Object.entries(w)) M(A, C, () => []).push(y)
            }
            if (it) {
                let w = ne({
                    browser: t,
                    baseRequestUrl: _,
                    widgetId: m
                });
                for (let [C, y] of Object.entries(w)) M(A, C, () => []).push(y)
            }
            if (p || E || f) {
                let w = oe({
                    init: n,
                    baseRequestUrl: _,
                    widgetId: m,
                    browser: t
                });
                for (let [C, y] of Array.from(w)) M(A, C, () => []).push(y)
            }
            if (T) {
                let w = he({
                    browser: t,
                    baseRequestUrl: _,
                    widgetId: m
                });
                for (let [C, y] of Object.entries(w)) M(A, C, () => []).push(y)
            }
            if (h) {
                let w = Ce({
                    browser: t,
                    baseRequestUrl: _,
                    widgetId: m
                });
                for (let [C, y] of Object.entries(w)) M(A, C, () => []).push(y)
            }
            let ut = Array.from(A.keys());
            for (let w of ut) e.subscribe(w, C => u(null, null, function*() {
                let y = A.get(C.name) || [];
                yield Promise.all(y.map(lt => lt(C)))
            }))
        }))
    });
    var ge = yt(ot());
})();