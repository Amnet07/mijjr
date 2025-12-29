(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [140], {
        4567: function(e, t, r) {
            Promise.resolve().then(r.bind(r, 8307))
        },
        8307: function(e, t, r) {
            "use strict";
            r.r(t), r.d(t, {
                default: function() {
                    return f
                },
                dynamic: function() {
                    return g
                }
            });
            var n = r(7437),
                a = r(2265),
                i = r(521),
                s = r(7648),
                l = r(2141),
                o = r(6070),
                d = r(2869),
                c = r(2660),
                u = r(3229);
            let g = "force-dynamic";

            function f() {
                let [e, t] = (0, a.useState)("AdBlueMedia"), [r, g] = (0, a.useState)(!0);
                (0, a.useEffect)(() => {
                    f()
                }, []);
                let f = async () => {
                        try {
                            let {
                                data: e,
                                error: r
                            } = await l.O.from("global_settings").select("*").eq("id", "global").single();
                            console.log("Fetch global settings result:", {
                                data: e,
                                error: r
                            }), r && console.error("Fetch error:", r), e && (console.log("Current ad_network from DB:", e.ad_network), t(e.ad_network || "AdBlueMedia"))
                        } catch (e) {
                            console.error("Error fetching settings:", e)
                        } finally {
                            g(!1)
                        }
                    },
                    h = async () => {
                        try {
                            console.log("Attempting to save ad_network:", e);
                            let {
                                data: t,
                                error: r
                            } = await l.O.from("global_settings").upsert({
                                id: "global",
                                ad_network: e
                            }, {
                                onConflict: "id"
                            }).select();
                            console.log("Upsert result:", {
                                data: t,
                                error: r
                            }), r ? (console.error("Save error:", r), alert("Error saving settings: " + r.message)) : (console.log("Successfully saved! New value:", e), alert("Global settings saved successfully! This will apply to all games/apps using global network."), f())
                        } catch (e) {
                            console.error("Error saving settings:", e), alert("Error saving settings")
                        }
                    };
                return r ? (0, n.jsx)("div", {
                    className: "min-h-screen flex items-center justify-center",
                    children: (0, n.jsx)("div", {
                        className: "text-white",
                        children: "Loading..."
                    })
                }) : (0, n.jsx)("div", {
                    className: "min-h-screen p-8",
                    children: (0, n.jsxs)("div", {
                        className: "container mx-auto max-w-3xl",
                        children: [(0, n.jsxs)(i.E.div, {
                            initial: {
                                opacity: 0,
                                y: 20
                            },
                            animate: {
                                opacity: 1,
                                y: 0
                            },
                            className: "mb-8",
                            children: [(0, n.jsx)(s.default, {
                                href: "/admin",
                                children: (0, n.jsxs)(d.z, {
                                    variant: "ghost",
                                    className: "mb-4 text-gray-400 hover:text-white",
                                    children: [(0, n.jsx)(c.Z, {
                                        className: "w-4 h-4 mr-2"
                                    }), "Back to Dashboard"]
                                })
                            }), (0, n.jsx)("h1", {
                                className: "text-4xl font-bold text-white mb-2",
                                children: "Global Settings"
                            }), (0, n.jsx)("p", {
                                className: "text-gray-400",
                                children: "Configure default ad network for all games and apps"
                            })]
                        }), (0, n.jsx)(i.E.div, {
                            initial: {
                                opacity: 0,
                                y: 20
                            },
                            animate: {
                                opacity: 1,
                                y: 0
                            },
                            transition: {
                                delay: .1
                            },
                            children: (0, n.jsxs)(o.Zb, {
                                className: "bg-gray-800 border-gray-700",
                                children: [(0, n.jsxs)(o.Ol, {
                                    children: [(0, n.jsx)(o.ll, {
                                        className: "text-white",
                                        children: "Ad Network Configuration"
                                    }), (0, n.jsx)(o.SZ, {
                                        className: "text-gray-400",
                                        children: "Select the default ad network for verification links. Individual games/apps can override this setting."
                                    })]
                                }), (0, n.jsxs)(o.aY, {
                                    className: "space-y-6",
                                    children: [(0, n.jsxs)("div", {
                                        children: [(0, n.jsx)("label", {
                                            className: "text-sm text-gray-400 mb-3 block font-semibold",
                                            children: "Default Ad Network"
                                        }), (0, n.jsxs)("div", {
                                            className: "grid grid-cols-1 md:grid-cols-2 gap-4",
                                            children: [(0, n.jsx)("button", {
                                                onClick: () => t("AdBlueMedia"),
                                                className: "p-6 rounded-lg border-2 transition-all ".concat("AdBlueMedia" === e ? "border-purple-500 bg-purple-500/10" : "border-gray-700 hover:border-gray-600"),
                                                children: (0, n.jsxs)("div", {
                                                    className: "text-center",
                                                    children: [(0, n.jsx)("div", {
                                                        className: "text-2xl mb-2",
                                                        children: "\uD83D\uDD35"
                                                    }), (0, n.jsx)("p", {
                                                        className: "text-white font-semibold text-lg mb-1",
                                                        children: "AdBlueMedia"
                                                    }), (0, n.jsx)("p", {
                                                        className: "text-xs text-gray-400",
                                                        children: "vrfget.com"
                                                    })]
                                                })
                                            }), (0, n.jsx)("button", {
                                                onClick: () => t("OGAds"),
                                                className: "p-6 rounded-lg border-2 transition-all ".concat("OGAds" === e ? "border-green-500 bg-green-500/10" : "border-gray-700 hover:border-gray-600"),
                                                children: (0, n.jsxs)("div", {
                                                    className: "text-center",
                                                    children: [(0, n.jsx)("div", {
                                                        className: "text-2xl mb-2",
                                                        children: "\uD83D\uDFE2"
                                                    }), (0, n.jsx)("p", {
                                                        className: "text-white font-semibold text-lg mb-1",
                                                        children: "OGAds"
                                                    }), (0, n.jsx)("p", {
                                                        className: "text-xs text-gray-400",
                                                        children: "devicechecky.com"
                                                    })]
                                                })
                                            })]
                                        })]
                                    }), (0, n.jsxs)("div", {
                                        className: "bg-blue-500/10 border border-blue-500/30 rounded-lg p-4",
                                        children: [(0, n.jsx)("p", {
                                            className: "text-blue-400 text-sm font-semibold mb-2",
                                            children: "ℹ️ How It Works:"
                                        }), (0, n.jsxs)("ul", {
                                            className: "text-gray-300 text-sm space-y-1 list-disc list-inside",
                                            children: [(0, n.jsx)("li", {
                                                children: "This setting applies to all games/apps by default"
                                            }), (0, n.jsx)("li", {
                                                children: "Each game/app can override this with their own network choice"
                                            }), (0, n.jsx)("li", {
                                                children: "Links are auto-generated based on the game/app name"
                                            }), (0, n.jsx)("li", {
                                                children: "Changes take effect immediately for new generations"
                                            })]
                                        })]
                                    }), (0, n.jsxs)("div", {
                                        className: "bg-gray-900 rounded-lg p-4 space-y-2",
                                        children: [(0, n.jsx)("p", {
                                            className: "text-white font-semibold text-sm mb-2",
                                            children: "Current Network Preview:"
                                        }), (0, n.jsxs)("div", {
                                            className: "space-y-2 text-xs",
                                            children: [(0, n.jsxs)("div", {
                                                children: [(0, n.jsx)("span", {
                                                    className: "text-gray-400",
                                                    children: "Code Generation Link:"
                                                }), (0, n.jsx)("code", {
                                                    className: "block mt-1 p-2 bg-gray-800 rounded text-green-400 overflow-x-auto",
                                                    children: "AdBlueMedia" === e ? "https://vrfget.com/84e1cd7?s1=YE[NicheName]" : "https://devicechecky.com/cl/i/6dw8nv?affsub4=YE[nichename]"
                                                })]
                                            }), (0, n.jsxs)("div", {
                                                children: [(0, n.jsx)("span", {
                                                    className: "text-gray-400",
                                                    children: "Verification Link:"
                                                }), (0, n.jsx)("code", {
                                                    className: "block mt-1 p-2 bg-gray-800 rounded text-cyan-400 overflow-x-auto",
                                                    children: "AdBlueMedia" === e ? "https://vrfget.com/b1f39a5?s1=YE[NicheName]" : "https://devicechecky.com/cl/i/dv852w?affsub4=YE[nichename]"
                                                })]
                                            })]
                                        })]
                                    }), (0, n.jsxs)(d.z, {
                                        onClick: h,
                                        className: "w-full bg-purple-600 hover:bg-purple-700 py-6 text-lg",
                                        children: [(0, n.jsx)(u.Z, {
                                            className: "w-5 h-5 mr-2"
                                        }), "Save Global Settings"]
                                    })]
                                })]
                            })
                        })]
                    })
                })
            }
        },
        2869: function(e, t, r) {
            "use strict";
            r.d(t, {
                z: function() {
                    return o
                }
            });
            var n = r(7437),
                a = r(2265),
                i = r(535),
                s = r(4508);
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
                o = a.forwardRef((e, t) => {
                    let {
                        className: r,
                        variant: a,
                        size: i,
                        ...o
                    } = e;
                    return (0, n.jsx)("button", {
                        className: (0, s.cn)(l({
                            variant: a,
                            size: i,
                            className: r
                        })),
                        ref: t,
                        ...o
                    })
                });
            o.displayName = "Button"
        },
        6070: function(e, t, r) {
            "use strict";
            r.d(t, {
                Ol: function() {
                    return l
                },
                SZ: function() {
                    return d
                },
                Zb: function() {
                    return s
                },
                aY: function() {
                    return c
                },
                ll: function() {
                    return o
                }
            });
            var n = r(7437),
                a = r(2265),
                i = r(4508);
            let s = a.forwardRef((e, t) => {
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
            s.displayName = "Card";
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
            let o = a.forwardRef((e, t) => {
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
            o.displayName = "CardTitle";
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
            let c = a.forwardRef((e, t) => {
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
            c.displayName = "CardContent", a.forwardRef((e, t) => {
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
            "use strict";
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
                        let s = await i.json(),
                            l = null;
                        return "exact" === this.selectOptions.count && (l = Array.isArray(s) ? s.length : s ? 1 : 0), this.limitCount && Array.isArray(s) && (s = s.slice(0, this.limitCount)), this.singleResult && Array.isArray(s) && (s = s[0] || null), {
                            data: s,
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
            "use strict";
            r.d(t, {
                $t: function() {
                    return d
                },
                Tf: function() {
                    return l
                },
                Uc: function() {
                    return o
                },
                cn: function() {
                    return i
                },
                uI: function() {
                    return s
                }
            });
            var n = r(1994),
                a = r(3335);

            function i() {
                for (var e = arguments.length, t = Array(e), r = 0; r < e; r++) t[r] = arguments[r];
                return (0, a.m6)((0, n.W)(t))
            }

            function s(e) {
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

            function o() {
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
        2660: function(e, t, r) {
            "use strict";
            r.d(t, {
                Z: function() {
                    return n
                }
            });
            let n = (0, r(9763).Z)("ArrowLeft", [
                ["path", {
                    d: "m12 19-7-7 7-7",
                    key: "1l729n"
                }],
                ["path", {
                    d: "M19 12H5",
                    key: "x3x0zl"
                }]
            ])
        },
        3229: function(e, t, r) {
            "use strict";
            r.d(t, {
                Z: function() {
                    return n
                }
            });
            let n = (0, r(9763).Z)("Save", [
                ["path", {
                    d: "M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z",
                    key: "1owoqh"
                }],
                ["polyline", {
                    points: "17 21 17 13 7 13 7 21",
                    key: "1md35c"
                }],
                ["polyline", {
                    points: "7 3 7 8 15 8",
                    key: "8nz8an"
                }]
            ])
        },
        535: function(e, t, r) {
            "use strict";
            r.d(t, {
                j: function() {
                    return s
                }
            });
            var n = r(1994);
            let a = e => "boolean" == typeof e ? `${e}` : 0 === e ? "0" : e,
                i = n.W,
                s = (e, t) => r => {
                    var n;
                    if ((null == t ? void 0 : t.variants) == null) return i(e, null == r ? void 0 : r.class, null == r ? void 0 : r.className);
                    let {
                        variants: s,
                        defaultVariants: l
                    } = t, o = Object.keys(s).map(e => {
                        let t = null == r ? void 0 : r[e],
                            n = null == l ? void 0 : l[e];
                        if (null === t) return null;
                        let i = a(t) || a(n);
                        return s[e][i]
                    }), d = r && Object.entries(r).reduce((e, t) => {
                        let [r, n] = t;
                        return void 0 === n || (e[r] = n), e
                    }, {});
                    return i(e, o, null == t ? void 0 : null === (n = t.compoundVariants) || void 0 === n ? void 0 : n.reduce((e, t) => {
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
    },
    function(e) {
        e.O(0, [137, 521, 451, 971, 117, 744], function() {
            return e(e.s = 4567)
        }), _N_E = e.O()
    }
]);