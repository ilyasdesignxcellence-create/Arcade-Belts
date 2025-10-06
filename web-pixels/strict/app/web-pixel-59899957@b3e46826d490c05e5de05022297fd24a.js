(() => {
    var K = Object.create;
    var T = Object.defineProperty;
    var B = Object.getOwnPropertyDescriptor;
    var U = Object.getOwnPropertyNames;
    var W = Object.getPrototypeOf,
        X = Object.prototype.hasOwnProperty;
    var d = (c, o) => () => (c && (o = c(c = 0)), o);
    var Y = (c, o) => () => (o || c((o = {
        exports: {}
    }).exports, o), o.exports);
    var $ = (c, o, a, _) => {
        if (o && typeof o == "object" || typeof o == "function")
            for (let r of U(o)) !X.call(c, r) && r !== a && T(c, r, {
                get: () => o[r],
                enumerable: !(_ = B(o, r)) || _.enumerable
            });
        return c
    };
    var F = (c, o, a) => (a = c != null ? K(W(c)) : {}, $(o || !c || !c.__esModule ? T(a, "default", {
        value: c,
        enumerable: !0
    }) : a, c));
    var l = (c, o, a) => new Promise((_, r) => {
        var N = i => {
                try {
                    n(a.next(i))
                } catch (g) {
                    r(g)
                }
            },
            I = i => {
                try {
                    n(a.throw(i))
                } catch (g) {
                    r(g)
                }
            },
            n = i => i.done ? _(i.value) : Promise.resolve(i.value).then(N, I);
        n((a = a.apply(c, o)).next())
    });
    var w, R = d(() => {
        w = "WebPixel::Render"
    });
    var h, S = d(() => {
        R();
        h = function(o) {
            return shopify.extend(w, o)
        }
    });
    var y = d(() => {});
    var C = d(() => {});
    var P = d(() => {});
    var v = d(() => {
        y();
        C();
        P()
    });
    var D = d(() => {
        S();
        v()
    });
    var b = d(() => {
        D()
    });
    var L = Y(E => {
        b();
        var H = "https://affiliate.grin.co/collect",
            J = "true",
            A = "_gLink",
            k = "_gToken",
            p = "_gContact",
            Q = "_gAttributionWindow",
            x = "link_id",
            G = "token",
            M = "contact_id",
            j = "attribution_window",
            V = "conversion",
            q = "view";
        h(({
            configuration: c,
            analytics: o,
            browser: a
        }) => {
            let _ = e => l(E, null, function*() {
                    let t;
                    try {
                        t = yield a.localStorage.getItem(e)
                    } catch (u) {
                        return !1
                    }
                    return t
                }),
                r = (e, t) => l(E, null, function*() {
                    return a.localStorage.setItem(e, t)
                }),
                N = e => l(E, null, function*() {
                    let t;
                    try {
                        t = yield a.cookie.get(e)
                    } catch (u) {
                        return !1
                    }
                    return t
                }),
                I = (e, t) => l(E, null, function*() {
                    return yield a.cookie.set(e, t)
                }),
                n = (e, t = !1) => {
                    J && (t ? console.log(e) : console.debug("GRIN: " + e))
                },
                i = e => {
                    let t = btoa(JSON.stringify(e));
                    n("SEND ENCODED PAYLOAD:"), n(t, !0), a.sendBeacon(H + "?payload=" + t)
                },
                g = e => l(E, null, function*() {
                    let t;
                    e.search !== "" ? t = new URLSearchParams(e.search) : t = new URLSearchParams(e.hash), n("QUERY PARAMS ENTRIES:");
                    for (let [u, m] of t.entries()) n(`${u}, ${m}`);
                    t.has(x) && (yield r(A, t.get(x))), t.has(G) && (yield r(k, t.get(G))), t.has(M) && (yield r(p, t.get(M))), yield r(Q, t.get(j) || 30)
                }),
                O = (e, t) => l(E, null, function*() {
                    e.context.document.location && (yield g(e.context.document.location));
                    let u = (yield _(A)) || (yield N(A)),
                        m = (yield _(k)) || (yield N(k)),
                        f = (yield _(p)) || (yield N(p)),
                        s = {};
                    return m && f && u ? (s = {
                        token: m,
                        link_id: u,
                        contact_id: f,
                        event: t,
                        url: e.context.document.location.origin + e.context.document.location.pathname,
                        referrer: e.context.document.referrer,
                        user_agent: e.context.navigator.userAgent
                    }, t === V && (s.currency = e.data.checkout.subtotalPrice.currencyCode, s.customer_id = e.data.checkout.contact_id, s.order_id = e.data.checkout.order.id, s.checkout_token = e.data.checkout.token, s.total = e.data.checkout.subtotalPrice.amount)) : n("EVENT Failed: Link: " + u + " Token: " + m + "Contact: " + f), n(s, !0), s
                });
            n("Pixel Registered"), o.subscribe("checkout_completed", e => {
                O(e, V).then(t => {
                    i(t)
                }).catch(t => {
                    n(t)
                })
            }), o.subscribe("page_viewed", e => {
                O(e, q).then(t => {
                    i(t)
                }).catch(t => {
                    n(t)
                })
            })
        })
    });
    var mt = F(L());
})();