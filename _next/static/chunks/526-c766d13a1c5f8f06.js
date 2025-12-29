"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [526], {
        5974: function(e, t, r) {
            r.d(t, {
                C: function() {
                    return l
                }
            });
            var n = r(7437);
            r(2265);
            var a = r(535),
                i = r(4508);
            let o = (0, a.j)("inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2", {
                variants: {
                    variant: {
                        default: "border-transparent bg-primary text-primary-foreground hover:bg-primary/80",
                        secondary: "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
                        destructive: "border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80",
                        outline: "text-foreground"
                    }
                },
                defaultVariants: {
                    variant: "default"
                }
            });

            function l(e) {
                let {
                    className: t,
                    variant: r,
                    ...a
                } = e;
                return (0, n.jsx)("div", {
                    className: (0, i.cn)(o({
                        variant: r
                    }), t),
                    ...a
                })
            }
        },
        2869: function(e, t, r) {
            r.d(t, {
                z: function() {
                    return s
                }
            });
            var n = r(7437),
                a = r(2265),
                i = r(535),
                o = r(4508);
            let l = (0, i.j)("inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50", {
                    variants: {
                        variant: {
                            default: "bg-primary text-primary-foreground hover:bg-primary/90",
                            destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
                            outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
                            secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
                            ghost: "hover:bg-accent hover:text-accent-foreground",
                            link: "text-primary underline-offset-4 hover:underline"
                        },
                        size: {
                            default: "h-10 px-4 py-2",
                            sm: "h-9 rounded-md px-3",
                            lg: "h-11 rounded-md px-8",
                            icon: "h-10 w-10"
                        }
                    },
                    defaultVariants: {
                        variant: "default",
                        size: "default"
                    }
                }),
                s = a.forwardRef((e, t) => {
                    let {
                        className: r,
                        variant: a,
                        size: i,
                        ...s
                    } = e;
                    return (0, n.jsx)("button", {
                        className: (0, o.cn)(l({
                            variant: a,
                            size: i,
                            className: r
                        })),
                        ref: t,
                        ...s
                    })
                });
            s.displayName = "Button"
        },
        6070: function(e, t, r) {
            r.d(t, {
                Ol: function() {
                    return l
                },
                SZ: function() {
                    return d
                },
                Zb: function() {
                    return o
                },
                aY: function() {
                    return u
                },
                ll: function() {
                    return s
                }
            });
            var n = r(7437),
                a = r(2265),
                i = r(4508);
            let o = a.forwardRef((e, t) => {
                let {
                    className: r,
                    ...a
                } = e;
                return (0, n.jsx)("div", {
                    ref: t,
                    className: (0, i.cn)("rounded-lg border bg-card text-card-foreground shadow-sm", r),
                    ...a
                })
            });
            o.displayName = "Card";
            let l = a.forwardRef((e, t) => {
                let {
                    className: r,
                    ...a
                } = e;
                return (0, n.jsx)("div", {
                    ref: t,
                    className: (0, i.cn)("flex flex-col space-y-1.5 p-6", r),
                    ...a
                })
            });
            l.displayName = "CardHeader";
            let s = a.forwardRef((e, t) => {
                let {
                    className: r,
                    ...a
                } = e;
                return (0, n.jsx)("h3", {
                    ref: t,
                    className: (0, i.cn)("text-2xl font-semibold leading-none tracking-tight", r),
                    ...a
                })
            });
            s.displayName = "CardTitle";
            let d = a.forwardRef((e, t) => {
                let {
                    className: r,
                    ...a
                } = e;
                return (0, n.jsx)("p", {
                    ref: t,
                    className: (0, i.cn)("text-sm text-muted-foreground", r),
                    ...a
                })
            });
            d.displayName = "CardDescription";
            let u = a.forwardRef((e, t) => {
                let {
                    className: r,
                    ...a
                } = e;
                return (0, n.jsx)("div", {
                    ref: t,
                    className: (0, i.cn)("p-6 pt-0", r),
                    ...a
                })
            });
            u.displayName = "CardContent", a.forwardRef((e, t) => {
                let {
                    className: r,
                    ...a
                } = e;
                return (0, n.jsx)("div", {
                    ref: t,
                    className: (0, i.cn)("flex items-center p-6 pt-0", r),
                    ...a
                })
            }).displayName = "CardFooter"
        },
        2141: function(e, t, r) {
            r.d(t, {
                O: function() {
                    return i
                }
            });
            class n {
                from(e) {
                    return new a(e)
                }
            }
            class a {
                select() {
                    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "*",
                        t = arguments.length > 1 ? arguments[1] : void 0;
                    return this.selectColumns = e, this.selectOptions = t || {}, this.pendingOperation = "select", this
                }
                eq(e, t) {
                    return this.filters.push({
                        type: "eq",
                        column: e,
                        value: t
                    }), this
                }
                ilike(e, t) {
                    return this.filters.push({
                        type: "ilike",
                        column: e,
                        value: t
                    }), this
                }
                limit(e) {
                    return this.limitCount = e, this
                }
                single() {
                    return this.singleResult = !0, this
                }
                order(e, t) {
                    return this.orderColumn = e, this.orderAscending = (null == t ? void 0 : t.ascending) !== !1, this
                }
                insert(e) {
                    return this.pendingOperation = "insert", this.pendingData = e, this
                }
                update(e) {
                    return this.pendingOperation = "update", this.pendingData = e, this
                }
                upsert(e, t) {
                    return this.pendingOperation = "upsert", this.pendingData = e, this
                }
                delete() {
                    return this.pendingOperation = "delete", this
                }
                async executeInsert() {
                    try {
                        let e = this.getEndpoint(),
                            t = Array.isArray(this.pendingData) ? this.pendingData : [this.pendingData],
                            r = [];
                        for (let n of t) {
                            let t = await fetch(e, {
                                method: "POST",
                                headers: {
                                    "Content-Type": "application/json"
                                },
                                body: JSON.stringify(n)
                            });
                            if (!t.ok) {
                                let e = await t.json();
                                return {
                                    data: null,
                                    error: Error(e.error || "Insert failed")
                                }
                            }
                            r.push(await t.json())
                        }
                        return {
                            data: r,
                            error: null
                        }
                    } catch (e) {
                        return {
                            data: null,
                            error: e
                        }
                    }
                }
                async executeUpdate() {
                    try {
                        let e = this.filters.find(e => "id" === e.column || "game_id" === e.column || "app_id" === e.column);
                        if (!e) return {
                            data: null,
                            error: Error("No ID filter for update")
                        };
                        let t = this.getEndpoint();
                        if ("delivery_settings" === this.table || "app_delivery_settings" === this.table) {
                            t = "/api/settings/delivery";
                            let r = { ...this.pendingData
                            };
                            "game_id" === e.column && (r.game_id = e.value), "app_id" === e.column && (r.app_id = e.value);
                            let n = await fetch(t, {
                                method: "PUT",
                                headers: {
                                    "Content-Type": "application/json"
                                },
                                body: JSON.stringify(r)
                            });
                            if (!n.ok) {
                                let e = await n.json();
                                return {
                                    data: null,
                                    error: Error(e.error || "Update failed")
                                }
                            }
                            return {
                                data: await n.json(),
                                error: null
                            }
                        }
                        if ("global_settings" === this.table) {
                            t = "/api/settings";
                            let e = await fetch(t, {
                                method: "PUT",
                                headers: {
                                    "Content-Type": "application/json"
                                },
                                body: JSON.stringify(this.pendingData)
                            });
                            if (!e.ok) {
                                let t = await e.json();
                                return {
                                    data: null,
                                    error: Error(t.error || "Update failed")
                                }
                            }
                            return {
                                data: await e.json(),
                                error: null
                            }
                        }
                        "id" === e.column && (t = "".concat(t, "/").concat(e.value));
                        let r = await fetch(t, {
                            method: "PUT",
                            headers: {
                                "Content-Type": "application/json"
                            },
                            body: JSON.stringify(this.pendingData)
                        });
                        if (!r.ok) {
                            let e = await r.json();
                            return {
                                data: null,
                                error: Error(e.error || "Update failed")
                            }
                        }
                        return {
                            data: await r.json(),
                            error: null
                        }
                    } catch (e) {
                        return {
                            data: null,
                            error: e
                        }
                    }
                }
                async executeDelete() {
                    try {
                        let e = this.filters.find(e => "id" === e.column || "game_id" === e.column);
                        if (!e) return {
                            data: null,
                            error: Error("No ID filter for delete")
                        };
                        let t = this.getEndpoint();
                        "resources" === this.table && "game_id" === e.column ? t = "/api/resources?game_id=".concat(e.value) : "id" === e.column && (t = "".concat(t, "/").concat(e.value));
                        let r = await fetch(t, {
                            method: "DELETE"
                        });
                        if (!r.ok) {
                            let e = await r.json();
                            return {
                                data: null,
                                error: Error(e.error || "Delete failed")
                            }
                        }
                        return {
                            data: {
                                success: !0
                            },
                            error: null
                        }
                    } catch (e) {
                        return {
                            data: null,
                            error: e
                        }
                    }
                }
                async executeSelect() {
                    try {
                        let e = this.getEndpoint(),
                            t = new URLSearchParams,
                            r = !1;
                        for (let n of this.filters)
                            if ("eq" === n.type) "id" === n.column ? (e = "".concat(e, "/").concat(n.value), r = !0) : "game_id" === n.column ? t.set("game_id", n.value) : "app_id" === n.column && t.set("app_id", n.value);
                            else if ("ilike" === n.type && "name" === n.column) {
                            let e = n.value.replace(/%/g, "");
                            t.set("search", e)
                        }
                        if ("delivery_settings" === this.table) {
                            e = "/api/settings/delivery";
                            let r = this.filters.find(e => "game_id" === e.column);
                            r && t.set("game_id", r.value)
                        } else if ("app_delivery_settings" === this.table) {
                            e = "/api/settings/delivery";
                            let r = this.filters.find(e => "app_id" === e.column);
                            r && t.set("app_id", r.value)
                        } else "global_settings" === this.table && (e = "/api/settings");
                        let n = t.toString(),
                            a = n && !r ? "".concat(e, "?").concat(n) : e,
                            i = await fetch(a);
                        if (!i.ok) {
                            if (404 === i.status) return {
                                data: this.singleResult ? null : [],
                                error: null,
                                count: 0
                            };
                            let e = await i.json();
                            return {
                                data: null,
                                error: Error(e.error || "Fetch failed")
                            }
                        }
                        let o = await i.json(),
                            l = null;
                        return "exact" === this.selectOptions.count && (l = Array.isArray(o) ? o.length : o ? 1 : 0), this.limitCount && Array.isArray(o) && (o = o.slice(0, this.limitCount)), this.singleResult && Array.isArray(o) && (o = o[0] || null), {
                            data: o,
                            error: null,
                            count: l
                        }
                    } catch (e) {
                        return {
                            data: null,
                            error: e
                        }
                    }
                }
                async execute() {
                    switch (this.pendingOperation) {
                        case "insert":
                            return this.executeInsert();
                        case "update":
                        case "upsert":
                            return this.executeUpdate();
                        case "delete":
                            return this.executeDelete();
                        default:
                            return this.executeSelect()
                    }
                }
                getEndpoint() {
                    switch (this.table) {
                        case "games":
                            return "/api/games";
                        case "apps":
                            return "/api/apps";
                        case "resources":
                            return "/api/resources";
                        case "delivery_settings":
                        case "app_delivery_settings":
                            return "/api/settings/delivery";
                        case "global_settings":
                            return "/api/settings";
                        default:
                            return "/api/".concat(this.table)
                    }
                }
                then(e, t) {
                    return this.execute().then(e, t)
                }
                constructor(e) {
                    this.filters = [], this.selectColumns = "*", this.selectOptions = {}, this.limitCount = null, this.singleResult = !1, this.orderColumn = null, this.orderAscending = !0, this.pendingOperation = "select", this.pendingData = null, this.table = e
                }
            }
            let i = new n
        },
        4508: function(e, t, r) {
            r.d(t, {
                $t: function() {
                    return d
                },
                Tf: function() {
                    return l
                },
                Uc: function() {
                    return s
                },
                cn: function() {
                    return i
                },
                uI: function() {
                    return o
                }
            });
            var n = r(1994),
                a = r(3335);

            function i() {
                for (var e = arguments.length, t = Array(e), r = 0; r < e; r++) t[r] = arguments[r];
                return (0, a.m6)((0, n.W)(t))
            }

            function o(e) {
                let t = function(e) {
                    let t = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(e);
                    return t ? {
                        r: parseInt(t[1], 16),
                        g: parseInt(t[2], 16),
                        b: parseInt(t[3], 16)
                    } : null
                }(e);
                return t ? "linear-gradient(to right, rgba(".concat(t.r, ", ").concat(t.g, ", ").concat(t.b, ", 0.6), rgba(").concat(t.r, ", ").concat(t.g, ", ").concat(t.b, ", 0.9))") : "linear-gradient(to right, ".concat(e, ", ").concat(e, ")")
            }

            function l() {
                let e = ["Epic", "Pro", "Mega", "Super", "Ultra", "Master", "Elite", "Legend", "King", "Queen"],
                    t = ["Gamer", "Player", "Warrior", "Hunter", "Knight", "Dragon", "Phoenix", "Wolf", "Tiger", "Lion"];
                return "".concat(e[Math.floor(Math.random() * e.length)]).concat(t[Math.floor(Math.random() * t.length)]).concat(Math.floor(9999 * Math.random()))
            }

            function s() {
                let e = [{
                    name: "United States",
                    code: "US",
                    flag: String.fromCodePoint(127482, 127480)
                }, {
                    name: "United Kingdom",
                    code: "GB",
                    flag: String.fromCodePoint(127468, 127463)
                }, {
                    name: "Canada",
                    code: "CA",
                    flag: String.fromCodePoint(127464, 127462)
                }, {
                    name: "Australia",
                    code: "AU",
                    flag: String.fromCodePoint(127462, 127482)
                }, {
                    name: "Germany",
                    code: "DE",
                    flag: String.fromCodePoint(127465, 127466)
                }, {
                    name: "France",
                    code: "FR",
                    flag: String.fromCodePoint(127467, 127479)
                }, {
                    name: "Spain",
                    code: "ES",
                    flag: String.fromCodePoint(127466, 127480)
                }, {
                    name: "Italy",
                    code: "IT",
                    flag: String.fromCodePoint(127470, 127481)
                }, {
                    name: "Brazil",
                    code: "BR",
                    flag: String.fromCodePoint(127463, 127479)
                }, {
                    name: "Mexico",
                    code: "MX",
                    flag: String.fromCodePoint(127474, 127485)
                }, {
                    name: "Japan",
                    code: "JP",
                    flag: String.fromCodePoint(127471, 127477)
                }, {
                    name: "South Korea",
                    code: "KR",
                    flag: String.fromCodePoint(127472, 127479)
                }, {
                    name: "India",
                    code: "IN",
                    flag: String.fromCodePoint(127470, 127475)
                }, {
                    name: "Netherlands",
                    code: "NL",
                    flag: String.fromCodePoint(127475, 127473)
                }, {
                    name: "Sweden",
                    code: "SE",
                    flag: String.fromCodePoint(127480, 127466)
                }, {
                    name: "Norway",
                    code: "NO",
                    flag: String.fromCodePoint(127475, 127476)
                }, {
                    name: "Denmark",
                    code: "DK",
                    flag: String.fromCodePoint(127465, 127472)
                }, {
                    name: "Poland",
                    code: "PL",
                    flag: String.fromCodePoint(127477, 127473)
                }, {
                    name: "Turkey",
                    code: "TR",
                    flag: String.fromCodePoint(127481, 127479)
                }, {
                    name: "Argentina",
                    code: "AR",
                    flag: String.fromCodePoint(127462, 127479)
                }, {
                    name: "Russia",
                    code: "RU",
                    flag: String.fromCodePoint(127479, 127482)
                }, {
                    name: "China",
                    code: "CN",
                    flag: String.fromCodePoint(127464, 127475)
                }, {
                    name: "Thailand",
                    code: "TH",
                    flag: String.fromCodePoint(127481, 127469)
                }, {
                    name: "Philippines",
                    code: "PH",
                    flag: String.fromCodePoint(127477, 127469)
                }];
                return e[Math.floor(Math.random() * e.length)]
            }

            function d() {
                return Math.floor(9 * Math.random()) + 12
            }
        },
        535: function(e, t, r) {
            r.d(t, {
                j: function() {
                    return o
                }
            });
            var n = r(1994);
            let a = e => "boolean" == typeof e ? `${e}` : 0 === e ? "0" : e,
                i = n.W,
                o = (e, t) => r => {
                    var n;
                    if ((null == t ? void 0 : t.variants) == null) return i(e, null == r ? void 0 : r.class, null == r ? void 0 : r.className);
                    let {
                        variants: o,
                        defaultVariants: l
                    } = t, s = Object.keys(o).map(e => {
                        let t = null == r ? void 0 : r[e],
                            n = null == l ? void 0 : l[e];
                        if (null === t) return null;
                        let i = a(t) || a(n);
                        return o[e][i]
                    }), d = r && Object.entries(r).reduce((e, t) => {
                        let [r, n] = t;
                        return void 0 === n || (e[r] = n), e
                    }, {});
                    return i(e, s, null == t ? void 0 : null === (n = t.compoundVariants) || void 0 === n ? void 0 : n.reduce((e, t) => {
                        let {
                            class: r,
                            className: n,
                            ...a
                        } = t;
                        return Object.entries(a).every(e => {
                            let [t, r] = e;
                            return Array.isArray(r) ? r.includes({ ...l,
                                ...d
                            }[t]) : ({ ...l,
                                ...d
                            })[t] === r
                        }) ? [...e, r, n] : e
                    }, []), null == r ? void 0 : r.class, null == r ? void 0 : r.className)
                }
        }
    }
]);