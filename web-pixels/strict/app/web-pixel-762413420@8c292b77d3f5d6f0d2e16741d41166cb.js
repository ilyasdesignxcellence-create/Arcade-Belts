(() => {
    var y = Object.create;
    var u = Object.defineProperty;
    var D = Object.getOwnPropertyDescriptor;
    var E = Object.getOwnPropertyNames;
    var O = Object.getPrototypeOf,
        S = Object.prototype.hasOwnProperty;
    var l = (e, t) => () => (e && (t = e(e = 0)), t);
    var T = (e, t) => () => (t || e((t = {
        exports: {}
    }).exports, t), t.exports);
    var _ = (e, t, o, n) => {
        if (t && typeof t == "object" || typeof t == "function")
            for (let r of E(t)) !S.call(e, r) && r !== o && u(e, r, {
                get: () => t[r],
                enumerable: !(n = D(t, r)) || n.enumerable
            });
        return e
    };
    var P = (e, t, o) => (o = e != null ? y(O(e)) : {}, _(t || !e || !e.__esModule ? u(o, "default", {
        value: e,
        enumerable: !0
    }) : o, e));
    var p = (e, t, o) => new Promise((n, r) => {
        var i = a => {
                try {
                    c(o.next(a))
                } catch (m) {
                    r(m)
                }
            },
            h = a => {
                try {
                    c(o.throw(a))
                } catch (m) {
                    r(m)
                }
            },
            c = a => a.done ? n(a.value) : Promise.resolve(a.value).then(i, h);
        c((o = o.apply(e, t)).next())
    });
    var g, v = l(() => {
        g = "WebPixel::Render"
    });
    var f, I = l(() => {
        v();
        f = e => shopify.extend(g, e)
    });
    var w = l(() => {
        I()
    });
    var N = l(() => {
        w()
    });
    var k = T(d => {
        N();
        f(({
            analytics: e,
            init: t,
            settings: o,
            browser: n
        }) => {
            e.subscribe("page_viewed", r => {
                p(d, null, function*() {
                    let i = encodeURIComponent(t.context.document.location.href),
                        h = encodeURIComponent(t.context.document.referrer),
                        c = "avmws",
                        a = yield x(n, c), m = yield fetch(o.url + "/shopify_visit.php?url=" + i + "&ref=" + h + "&avmws=" + a + "&merchantId=" + o.merchantId + "&shopName=" + o.shopName, {
                            method: "GET"
                        }).then(s => s.text()).then(s => s);
                    if (m.length !== 0) {
                        let s = c + "=" + m;
                        yield n.cookie.set(s), yield n.localStorage.setItem(c, m.split(";")[0])
                    }
                }).catch(console.error)
            }), e.subscribe("checkout_completed", r => {
                p(d, null, function*() {
                    let i = r.data.checkout,
                        h = "avmws",
                        c = encodeURIComponent(t.context.document.location.href),
                        a = encodeURIComponent(t.context.document.referrer),
                        m = yield x(n, h), s = {
                            merchantId: o.merchantId,
                            shopName: o.shopName,
                            avmwsData: m,
                            data: i,
                            url: c,
                            ref: a
                        };
                    fetch(o.url + "/shopify_order.php", {
                        method: "POST",
                        body: JSON.stringify(s),
                        keepalive: !0
                    })
                }).catch(console.error)
            })
        });
        var x = (e, t) => p(d, null, function*() {
            let o = yield e.localStorage.getItem(t);
            return o == null && (o = yield e.cookie.get(t)), o || ""
        })
    });
    var z = P(k());
})();