"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [686], {
        6479: function(e, t, a) {
            a.d(t, {
                j: function() {
                    return o
                }
            });
            var r = a(7437),
                n = a(2265),
                s = a(8614),
                i = a(521),
                l = a(4508);

            function o(e) {
                let {
                    resources: t,
                    type: a = "game"
                } = e, [o, c] = (0, n.useState)([]), [d, u] = (0, n.useState)(!1), [m, x] = (0, n.useState)(!0);
                (0, n.useEffect)(() => {
                    let e = navigator.userAgent.toLowerCase(),
                        t = e.includes("win"),
                        a = e.includes("linux") && !e.includes("android");
                    x(!t && !a)
                }, []);
                let f = (0, n.useCallback)(() => {
                    let e = t ? t.map(e => {
                        var t;
                        return {
                            name: e.name,
                            icon: e.icon,
                            amount: (t = Math.floor(.3 * e.min), Math.floor(Math.random() * (Math.floor(.8 * e.max) - t + 1)) + t)
                        }
                    }) : [];
                    return {
                        id: "".concat(Date.now(), "-").concat(Math.random()),
                        username: (0, l.Tf)(),
                        country: (0, l.Uc)(),
                        timeAgo: "Just now",
                        resources: e
                    }
                }, [t]);
                return (0, n.useEffect)(() => {
                    d || (c(Array.from({
                        length: 5
                    }, (e, t) => {
                        let a = f(),
                            r = t + Math.floor(2 * Math.random());
                        return { ...a,
                            id: "".concat(Date.now(), "-").concat(t),
                            timeAgo: 0 === r ? "Just now" : 1 === r ? "1 minute ago" : "".concat(r, " minutes ago")
                        }
                    })), u(!0));
                    let e = setInterval(() => {
                        let e = f();
                        c(t => [e, ...t.slice(0, 6)])
                    }, 1e4 + 2e3 * Math.random());
                    return () => clearInterval(e)
                }, [f, d]), (0, r.jsx)("div", {
                    className: "space-y-2",
                    children: (0, r.jsx)(s.M, {
                        mode: "popLayout",
                        children: o.map(e => (0, r.jsx)(i.E.div, {
                            initial: {
                                opacity: 0,
                                y: -20,
                                scale: .95
                            },
                            animate: {
                                opacity: 1,
                                y: 0,
                                scale: 1
                            },
                            exit: {
                                opacity: 0,
                                x: -100,
                                scale: .95
                            },
                            transition: {
                                duration: .3
                            },
                            className: "bg-gradient-to-r from-gray-800/80 to-gray-800/40 border border-gray-700/50 rounded-lg p-3 backdrop-blur-sm hover:border-gray-600/50 transition-colors",
                            children: (0, r.jsxs)("div", {
                                className: "flex items-start gap-3",
                                children: [m ? (0, r.jsx)("div", {
                                    className: "flex-shrink-0 flex items-center justify-center w-14 h-14 bg-gray-900/50 rounded-lg text-5xl",
                                    style: {
                                        fontFamily: '-apple-system, BlinkMacSystemFont, "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif',
                                        lineHeight: "1"
                                    },
                                    children: e.country.flag
                                }) : (0, r.jsx)("div", {
                                    className: "flex-shrink-0 flex items-center justify-center w-14 h-14 bg-gradient-to-br ".concat(function(e) {
                                        let t = ["from-blue-600 to-cyan-600", "from-purple-600 to-pink-600", "from-green-600 to-emerald-600", "from-orange-600 to-red-600", "from-indigo-600 to-blue-600", "from-pink-600 to-rose-600", "from-teal-600 to-cyan-600", "from-yellow-600 to-orange-600", "from-violet-600 to-purple-600", "from-rose-600 to-pink-600"];
                                        return t[e.split("").reduce((e, t) => e + t.charCodeAt(0), 0) % t.length]
                                    }(e.country.code), " rounded-lg font-bold text-white text-xl shadow-lg"),
                                    style: {
                                        textShadow: "0 1px 2px rgba(0,0,0,0.3)"
                                    },
                                    children: e.country.code
                                }), (0, r.jsxs)("div", {
                                    className: "flex-1 min-w-0",
                                    children: [(0, r.jsxs)("div", {
                                        className: "flex items-start justify-between gap-2",
                                        children: [(0, r.jsxs)("div", {
                                            className: "flex-1 min-w-0",
                                            children: [(0, r.jsx)("p", {
                                                className: "text-white font-semibold text-sm truncate",
                                                children: e.username
                                            }), (0, r.jsxs)("p", {
                                                className: "text-xs text-gray-400 mt-0.5 flex items-center gap-1.5",
                                                children: [m ? (0, r.jsx)("span", {
                                                    className: "text-base leading-none",
                                                    children: e.country.flag
                                                }) : (0, r.jsx)("span", {
                                                    className: "px-1.5 py-0.5 bg-blue-600/20 text-blue-400 rounded font-semibold text-[10px]",
                                                    children: e.country.code
                                                }), (0, r.jsx)("span", {
                                                    children: e.country.name
                                                }), (0, r.jsx)("span", {
                                                    children: "•"
                                                }), (0, r.jsx)("span", {
                                                    children: e.timeAgo
                                                })]
                                            })]
                                        }), (0, r.jsx)("div", {
                                            className: "text-green-400 text-xs font-bold bg-green-500/20 px-2.5 py-1 rounded-full border border-green-500/30 flex-shrink-0",
                                            children: "✓ Success"
                                        })]
                                    }), e.resources.length > 0 && (0, r.jsx)("div", {
                                        className: "mt-2 flex flex-wrap gap-1.5",
                                        children: e.resources.map((e, t) => {
                                            let a = e.icon && (e.icon.startsWith("http://") || e.icon.startsWith("https://"));
                                            return (0, r.jsxs)("div", {
                                                className: "inline-flex items-center gap-1.5 bg-gray-900/60 px-2.5 py-1 rounded-md border border-gray-700/50",
                                                children: [e.icon && (a ? (0, r.jsx)("img", {
                                                    src: e.icon,
                                                    alt: e.name,
                                                    className: "w-4 h-4 object-contain",
                                                    onError: e => {
                                                        e.currentTarget.style.display = "none"
                                                    }
                                                }) : (0, r.jsx)("span", {
                                                    className: "text-sm",
                                                    children: e.icon
                                                })), (0, r.jsxs)("span", {
                                                    className: "text-xs font-semibold text-emerald-400",
                                                    children: ["+", e.amount.toLocaleString()]
                                                }), (0, r.jsx)("span", {
                                                    className: "text-xs text-gray-300",
                                                    children: e.name
                                                })]
                                            }, t)
                                        })
                                    }), "app" === a && (0, r.jsx)("p", {
                                        className: "text-xs text-cyan-400 mt-2 font-medium",
                                        children: "\uD83D\uDCE6 Download completed"
                                    })]
                                })]
                            })
                        }, e.id))
                    })
                })
            }
        },
        2599: function(e, t, a) {
            a.d(t, {
                y: function() {
                    return o
                }
            });
            var r = a(7437),
                n = a(2265),
                s = a(521),
                i = a(3276);

            function l(e) {
                let {
                    primaryColor: t,
                    videoUrl: a = "https://www.youtube.com/watch?v=qjm2CUY54n0"
                } = e, [l, o] = (0, n.useState)(!1);
                return (0, r.jsx)(r.Fragment, {
                    children: (0, r.jsx)("div", {
                        className: "flex justify-center mb-5",
                        children: (0, r.jsx)(s.E.div, {
                            initial: {
                                opacity: 0,
                                scale: .95
                            },
                            animate: {
                                opacity: 1,
                                scale: 1
                            },
                            className: "relative w-full max-w-[280px] cursor-pointer group",
                            onMouseEnter: () => o(!0),
                            onMouseLeave: () => o(!1),
                            onClick: () => {
                                window.open(a, "_blank")
                            },
                            children: (0, r.jsxs)("div", {
                                className: "relative rounded-lg overflow-hidden",
                                style: {
                                    boxShadow: l ? "0 0 25px ".concat(t, "40, 0 4px 20px rgba(0,0,0,0.5)") : "0 4px 20px rgba(0,0,0,0.4)",
                                    border: "2px solid ".concat(l ? t : "#2a2a3a"),
                                    transition: "all 0.3s ease"
                                },
                                children: [(0, r.jsxs)("div", {
                                    className: "relative aspect-video flex items-center justify-center",
                                    style: {
                                        background: "\n                  linear-gradient(135deg, #12121a 0%, #1a1a24 50%, #12121a 100%)\n                "
                                    },
                                    children: [(0, r.jsx)("div", {
                                        className: "absolute inset-0 opacity-30",
                                        style: {
                                            backgroundImage: "\n                    linear-gradient(".concat(t, "10 1px, transparent 1px),\n                    linear-gradient(90deg, ").concat(t, "10 1px, transparent 1px)\n                  "),
                                            backgroundSize: "20px 20px"
                                        }
                                    }), (0, r.jsx)("div", {
                                        className: "absolute inset-0",
                                        style: {
                                            background: "radial-gradient(ellipse at center, ".concat(t, "15 0%, transparent 70%)")
                                        }
                                    }), (0, r.jsxs)("div", {
                                        className: "relative z-10 text-center px-4",
                                        children: [(0, r.jsx)("div", {
                                            className: "text-[10px] font-bold uppercase tracking-widest mb-2 opacity-70",
                                            style: {
                                                color: t
                                            },
                                            children: "\uD83D\uDCFA Video Guide"
                                        }), (0, r.jsxs)("h4", {
                                            className: "text-white font-bold text-base sm:text-lg leading-tight",
                                            style: {
                                                fontFamily: "'Syne', sans-serif"
                                            },
                                            children: ["Step-by-Step", (0, r.jsx)("br", {}), (0, r.jsx)("span", {
                                                style: {
                                                    color: t
                                                },
                                                children: "Tutorial"
                                            })]
                                        })]
                                    }), (0, r.jsx)("div", {
                                        className: "absolute inset-0 flex items-center justify-center",
                                        children: (0, r.jsxs)(s.E.div, {
                                            animate: {
                                                scale: l ? 1.1 : 1
                                            },
                                            transition: {
                                                duration: .2
                                            },
                                            className: "relative",
                                            children: [(0, r.jsx)(s.E.div, {
                                                className: "absolute inset-0 rounded-full",
                                                style: {
                                                    backgroundColor: t
                                                },
                                                animate: {
                                                    scale: [1, 1.4, 1],
                                                    opacity: [.4, 0, .4]
                                                },
                                                transition: {
                                                    duration: 2,
                                                    repeat: 1 / 0
                                                }
                                            }), (0, r.jsx)("div", {
                                                className: "relative w-14 h-14 rounded-full flex items-center justify-center transition-all duration-200",
                                                style: {
                                                    backgroundColor: l ? t : "rgba(0,0,0,0.6)",
                                                    border: "2px solid ".concat(t),
                                                    backdropFilter: "blur(4px)"
                                                },
                                                children: (0, r.jsx)(i.Z, {
                                                    className: "w-6 h-6 text-white fill-white ml-0.5"
                                                })
                                            })]
                                        })
                                    })]
                                }), (0, r.jsxs)("div", {
                                    className: "h-7 flex items-center justify-between px-2",
                                    style: {
                                        backgroundColor: "#0a0a0f"
                                    },
                                    children: [(0, r.jsxs)("div", {
                                        className: "flex items-center gap-1.5",
                                        children: [(0, r.jsx)("div", {
                                            className: "w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"
                                        }), (0, r.jsx)("span", {
                                            className: "text-[10px] text-gray-400 font-medium",
                                            children: "2:34"
                                        })]
                                    }), (0, r.jsx)("div", {
                                        className: "flex-1 mx-3 h-1 bg-gray-800 rounded-full overflow-hidden",
                                        children: (0, r.jsx)(s.E.div, {
                                            className: "h-full rounded-full",
                                            style: {
                                                backgroundColor: t
                                            },
                                            initial: {
                                                width: "0%"
                                            },
                                            animate: {
                                                width: l ? "8%" : "0%"
                                            },
                                            transition: {
                                                duration: .3
                                            }
                                        })
                                    }), (0, r.jsx)("span", {
                                        className: "text-[10px] font-medium transition-colors duration-200",
                                        style: {
                                            color: l ? t : "#6b7280"
                                        },
                                        children: "Watch"
                                    })]
                                })]
                            })
                        })
                    })
                })
            }

            function o(e) {
                let {
                    mode: t,
                    gameName: a,
                    gameIcon: i,
                    primaryColor: o,
                    selectedPlatform: c,
                    onUnlock: d,
                    onClose: u
                } = e, [m, x] = (0, n.useState)([]), [f, p] = (0, n.useState)(!0), [g, h] = (0, n.useState)(0), [y, b] = (0, n.useState)(!1), [v, j] = (0, n.useState)(347), [N, w] = (0, n.useState)(24), [k, C] = (0, n.useState)({
                    minutes: 7,
                    seconds: Math.floor(60 * Math.random())
                }), S = {
                    affSub4: "Ye".concat(a.replace(/\s+/g, "")),
                    maxOffers: 6,
                    requiredLeads: 2,
                    checkInterval: 15e3
                }, [E] = (0, n.useState)((() => {
                    let e = Math.floor(3 * Math.random()) + 6,
                        t = "";
                    for (let a = 0; a < e; a++) t += Math.floor(10 * Math.random()).toString();
                    return t
                })()), D = E.slice(0, Math.ceil(E.length / 2)), M = E.slice(Math.ceil(E.length / 2));
                (0, n.useEffect)(() => {
                    T()
                }, []), (0, n.useEffect)(() => {
                    if (y) return;
                    let e = setInterval(A, S.checkInterval);
                    return setTimeout(A, 2e3), () => clearInterval(e)
                }, [y]), (0, n.useEffect)(() => {
                    let e = setInterval(() => {
                        j(e => Math.max(280, Math.min(450, e + (Math.floor(13 * Math.random()) - 5)))), .35 > Math.random() && w(e => {
                            let t = Math.max(3, e - 1);
                            return t <= 5 && .1 > Math.random() ? Math.floor(21 * Math.random()) + 10 : t
                        })
                    }, 2e3);
                    return () => clearInterval(e)
                }, []), (0, n.useEffect)(() => {
                    let e = setInterval(() => {
                        C(e => {
                            let {
                                minutes: t,
                                seconds: a
                            } = e;
                            return --a < 0 && (a = 59, t--), t < 0 && (t = 7, a = Math.floor(60 * Math.random())), {
                                minutes: t,
                                seconds: a
                            }
                        })
                    }, 1e3);
                    return () => clearInterval(e)
                }, []);
                let T = (0, n.useCallback)(async () => {
                        try {
                            p(!0);
                            let e = await fetch("/api/offers?s1=".concat(S.affSub4)),
                                t = await e.json();
                            t.success && t.offers ? x(t.offers.slice(0, S.maxOffers)) : (console.error("Failed to load offers:", t.error), x([]))
                        } catch (e) {
                            console.error("Error loading offers:", e), x([])
                        } finally {
                            p(!1)
                        }
                    }, [S.affSub4]),
                    A = (0, n.useCallback)(() => {}, []),
                    I = Math.min(g / S.requiredLeads * 100, 100),
                    P = "ios" === c ? "iOS" : "android" === c ? "Android" : "Device",
                    L = {
                        code: {
                            title: "CODE ALMOST READY!",
                            subtitle: "Your activation code for ".concat(a, " is being generated"),
                            description: "Complete the verification to receive your unique code",
                            lockedLabel: "ACTIVATION CODE",
                            unlockedTitle: "\uD83C\uDF89 Code Generated!",
                            unlockedMessage: "Your code is now available",
                            statsLabel: "Codes Left"
                        },
                        device: {
                            title: "DEVICE VERIFICATION",
                            subtitle: "Verify your device to unlock ".concat(a, " resources"),
                            description: "Complete a quick verification to prove you're human",
                            lockedLabel: "VERIFICATION STATUS",
                            unlockedTitle: "✅ Device Verified!",
                            unlockedMessage: "Your device has been verified successfully",
                            statsLabel: "Slots Left"
                        },
                        app: {
                            title: "APP LOCKED",
                            subtitle: "We couldn't detect your exact ".concat(P, " version automatically"),
                            description: "To ensure you get the fully working latest version of ".concat(a, ", please complete a quick verification below"),
                            lockedLabel: "".concat(P.toUpperCase(), " VERSION"),
                            unlockedTitle: "✅ Version Verified!",
                            unlockedMessage: "".concat(a, " (Latest Version) is now ready to download for your ").concat(P, " device"),
                            statsLabel: "Downloads Left"
                        }
                    }[t];
                return (0, r.jsxs)(s.E.div, {
                    initial: {
                        opacity: 0
                    },
                    animate: {
                        opacity: 1
                    },
                    exit: {
                        opacity: 0
                    },
                    className: "fixed inset-0 z-50 overflow-y-auto",
                    style: {
                        background: "linear-gradient(to bottom, #0a0a0f, #12121a)"
                    },
                    children: [(0, r.jsxs)("div", {
                        className: "fixed inset-0 pointer-events-none",
                        children: [(0, r.jsx)("div", {
                            className: "absolute inset-0 opacity-40",
                            style: {
                                background: "\n              radial-gradient(ellipse 80% 50% at 50% -20%, ".concat(o, "20, transparent),\n              radial-gradient(ellipse 60% 40% at 100% 100%, #667eea15, transparent),\n              radial-gradient(ellipse 40% 30% at 0% 80%, #764ba215, transparent)\n            ")
                            }
                        }), (0, r.jsx)("div", {
                            className: "absolute inset-0",
                            style: {
                                backgroundImage: "\n              linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),\n              linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)\n            ",
                                backgroundSize: "60px 60px"
                            }
                        })]
                    }), u && (0, r.jsx)("button", {
                        onClick: u,
                        className: "fixed top-4 right-4 z-50 p-2 rounded-full bg-gray-800/80 hover:bg-gray-700 transition-colors",
                        children: (0, r.jsx)("svg", {
                            className: "w-6 h-6 text-gray-400",
                            fill: "none",
                            viewBox: "0 0 24 24",
                            stroke: "currentColor",
                            children: (0, r.jsx)("path", {
                                strokeLinecap: "round",
                                strokeLinejoin: "round",
                                strokeWidth: 2,
                                d: "M6 18L18 6M6 6l12 12"
                            })
                        })
                    }), (0, r.jsxs)("div", {
                        className: "relative z-10 max-w-[900px] mx-auto px-5 py-10",
                        children: [(0, r.jsxs)(s.E.div, {
                            initial: {
                                opacity: 0,
                                y: -30
                            },
                            animate: {
                                opacity: 1,
                                y: 0
                            },
                            className: "text-center mb-12",
                            children: [(0, r.jsx)("h1", {
                                className: "text-3xl md:text-4xl font-extrabold mb-3 tracking-tight",
                                style: {
                                    fontFamily: "'Syne', sans-serif",
                                    background: "linear-gradient(135deg, ".concat(o, " 0%, ").concat(o, "cc 100%)"),
                                    WebkitBackgroundClip: "text",
                                    WebkitTextFillColor: "transparent"
                                },
                                children: L.title
                            }), (0, r.jsx)("p", {
                                className: "text-gray-400 text-base max-w-lg mx-auto",
                                children: L.subtitle
                            }), (0, r.jsx)("p", {
                                className: "text-gray-500 text-sm mt-2",
                                children: L.description
                            })]
                        }), (0, r.jsxs)(s.E.div, {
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
                            className: "flex flex-wrap justify-center gap-4 mb-8",
                            children: [(0, r.jsxs)("div", {
                                className: "flex items-center gap-3 px-5 py-3 bg-[#1a1a24] border border-[#2a2a3a] rounded-xl",
                                children: [(0, r.jsx)("div", {
                                    className: "w-2 h-2 rounded-full animate-pulse",
                                    style: {
                                        background: o,
                                        boxShadow: "0 0 10px ".concat(o)
                                    }
                                }), (0, r.jsxs)("div", {
                                    children: [(0, r.jsx)("div", {
                                        className: "text-xs text-gray-500 uppercase tracking-wider",
                                        children: "Users Online"
                                    }), (0, r.jsx)("div", {
                                        className: "font-bold text-lg",
                                        style: {
                                            color: o,
                                            fontFamily: "'Syne', sans-serif"
                                        },
                                        children: v
                                    })]
                                })]
                            }), (0, r.jsxs)("div", {
                                className: "flex items-center gap-3 px-5 py-3 bg-[#1a1a24] border border-[#2a2a3a] rounded-xl",
                                children: [(0, r.jsx)("div", {
                                    className: "w-2 h-2 rounded-full bg-red-500 animate-pulse",
                                    style: {
                                        boxShadow: "0 0 10px #ef4444"
                                    }
                                }), (0, r.jsxs)("div", {
                                    children: [(0, r.jsx)("div", {
                                        className: "text-xs text-gray-500 uppercase tracking-wider",
                                        children: L.statsLabel
                                    }), (0, r.jsx)("div", {
                                        className: "font-bold text-lg text-red-500",
                                        style: {
                                            fontFamily: "'Syne', sans-serif"
                                        },
                                        children: N
                                    })]
                                })]
                            }), (0, r.jsxs)("div", {
                                className: "flex items-center gap-3 px-5 py-3 bg-[#1a1a24] border border-[#2a2a3a] rounded-xl",
                                children: [(0, r.jsx)("div", {
                                    className: "w-2 h-2 rounded-full bg-red-500 animate-pulse",
                                    style: {
                                        boxShadow: "0 0 10px #ef4444"
                                    }
                                }), (0, r.jsxs)("div", {
                                    children: [(0, r.jsx)("div", {
                                        className: "text-xs text-gray-500 uppercase tracking-wider",
                                        children: "Expires In"
                                    }), (0, r.jsxs)("div", {
                                        className: "font-bold text-lg text-red-500",
                                        style: {
                                            fontFamily: "'Syne', sans-serif"
                                        },
                                        children: [k.minutes, ":", k.seconds.toString().padStart(2, "0")]
                                    })]
                                })]
                            })]
                        }), (0, r.jsx)(s.E.div, {
                            initial: {
                                opacity: 0,
                                y: 20
                            },
                            animate: {
                                opacity: 1,
                                y: 0
                            },
                            transition: {
                                delay: .15
                            },
                            className: "mb-6",
                            children: (0, r.jsxs)("div", {
                                className: "relative bg-[#1a1a24] border rounded-xl p-5 text-center overflow-hidden transition-all duration-500 ".concat(y ? "border-2" : "border-[#2a2a3a]"),
                                style: y ? {
                                    borderColor: o,
                                    boxShadow: "0 0 40px ".concat(o, "20")
                                } : {},
                                children: [!y && (0, r.jsx)("div", {
                                    className: "absolute inset-0 bg-[#1a1a24]/60 backdrop-blur-sm z-10 pointer-events-none"
                                }), (0, r.jsxs)("div", {
                                    className: "relative z-20",
                                    children: [(0, r.jsx)("div", {
                                        className: "text-xs text-gray-500 uppercase tracking-widest mb-2",
                                        children: L.lockedLabel
                                    }), "code" === t && (0, r.jsxs)("div", {
                                        className: "inline-flex items-center bg-[#12121a] border border-[#2a2a3a] rounded-lg px-4 py-2 mb-4",
                                        children: [(0, r.jsx)("span", {
                                            className: "font-mono font-bold text-white tracking-widest text-xl",
                                            children: D
                                        }), (0, r.jsx)("span", {
                                            className: "font-mono font-bold tracking-widest text-xl transition-all duration-500 ".concat(y ? "" : "blur-sm"),
                                            style: {
                                                color: y ? o : "#606070"
                                            },
                                            children: M
                                        })]
                                    }), "device" === t && (0, r.jsxs)("div", {
                                        className: "mb-4",
                                        children: [i && (0, r.jsx)("img", {
                                            src: i,
                                            alt: "",
                                            className: "w-16 h-16 mx-auto rounded-xl mb-3"
                                        }), (0, r.jsx)("div", {
                                            className: "text-2xl ".concat(y ? "" : "blur-sm"),
                                            children: y ? "✅" : "\uD83D\uDD12"
                                        })]
                                    }), "app" === t && (0, r.jsxs)("div", {
                                        className: "mb-4",
                                        children: [(0, r.jsxs)("div", {
                                            className: "flex items-center justify-center gap-3 mb-4",
                                            children: [i && (0, r.jsx)("img", {
                                                src: i,
                                                alt: "",
                                                className: "w-14 h-14 rounded-xl transition-all duration-500 ".concat(y ? "" : "grayscale opacity-50")
                                            }), (0, r.jsxs)("div", {
                                                className: "text-left",
                                                children: [(0, r.jsx)("div", {
                                                    className: "font-bold text-white",
                                                    children: a
                                                }), (0, r.jsxs)("div", {
                                                    className: "text-sm text-gray-400",
                                                    children: [P, " Version"]
                                                })]
                                            })]
                                        }), !y && (0, r.jsx)("div", {
                                            className: "bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-3 mb-3",
                                            children: (0, r.jsxs)("div", {
                                                className: "flex items-center justify-center gap-2 text-yellow-400 text-sm",
                                                children: [(0, r.jsx)("span", {
                                                    children: "⚠️"
                                                }), (0, r.jsxs)("span", {
                                                    children: ["Could not detect ", P, " version"]
                                                })]
                                            })
                                        }), (0, r.jsxs)("div", {
                                            className: "inline-flex items-center gap-2 px-4 py-2 rounded-lg border transition-all duration-500 ".concat(y ? "bg-green-500/20 border-green-500" : "bg-red-500/10 border-red-500/30"),
                                            children: [(0, r.jsx)("span", {
                                                className: "text-lg",
                                                children: y ? "✅" : "\uD83D\uDD12"
                                            }), (0, r.jsx)("span", {
                                                className: "font-semibold ".concat(y ? "text-green-400" : "text-red-400"),
                                                children: y ? "Version Verified" : "Verification Required"
                                            })]
                                        })]
                                    }), (0, r.jsx)("h2", {
                                        className: "font-bold text-lg mb-2",
                                        style: {
                                            fontFamily: "'Syne', sans-serif"
                                        },
                                        children: y ? L.unlockedTitle : "code" === t ? "Code Locked" : "Verification Required"
                                    }), y ? (0, r.jsxs)("div", {
                                        className: "mt-4 p-4 rounded-lg border",
                                        style: {
                                            background: "".concat(o, "15"),
                                            borderColor: o
                                        },
                                        children: [(0, r.jsx)("p", {
                                            className: "text-gray-300 mb-3",
                                            children: L.unlockedMessage
                                        }), "code" === t && (0, r.jsx)("button", {
                                            className: "px-6 py-2 rounded-lg font-semibold text-black transition-all hover:scale-105",
                                            style: {
                                                background: o
                                            },
                                            onClick: () => {
                                                navigator.clipboard.writeText(E), alert("Code copied!")
                                            },
                                            children: "Copy Code"
                                        }), "app" === t && (0, r.jsxs)("button", {
                                            className: "px-6 py-3 rounded-lg font-semibold text-black transition-all hover:scale-105 flex items-center gap-2 mx-auto",
                                            style: {
                                                background: o
                                            },
                                            onClick: () => null == u ? void 0 : u(),
                                            children: [(0, r.jsx)("svg", {
                                                className: "w-5 h-5",
                                                fill: "none",
                                                viewBox: "0 0 24 24",
                                                stroke: "currentColor",
                                                children: (0, r.jsx)("path", {
                                                    strokeLinecap: "round",
                                                    strokeLinejoin: "round",
                                                    strokeWidth: 2,
                                                    d: "M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                                                })
                                            }), "Download ", a]
                                        })]
                                    }) : (0, r.jsxs)("div", {
                                        className: "flex items-center justify-center gap-2 text-gray-500 text-sm mt-2",
                                        children: [(0, r.jsx)("span", {
                                            className: "w-2 h-2 rounded-full animate-pulse",
                                            style: {
                                                background: o
                                            }
                                        }), (0, r.jsx)("span", {
                                            children: "Complete tasks below to unlock"
                                        })]
                                    })]
                                })]
                            })
                        }), (0, r.jsxs)(s.E.div, {
                            initial: {
                                opacity: 0,
                                y: 20
                            },
                            animate: {
                                opacity: 1,
                                y: 0
                            },
                            transition: {
                                delay: .2
                            },
                            className: "flex items-center justify-center gap-4 mb-10",
                            children: [(0, r.jsx)("div", {
                                className: "flex-1 max-w-[300px] h-2 bg-[#12121a] rounded-full overflow-hidden border border-[#2a2a3a]",
                                children: (0, r.jsx)("div", {
                                    className: "h-full rounded-full transition-all duration-500",
                                    style: {
                                        width: "".concat(I, "%"),
                                        background: "linear-gradient(135deg, ".concat(o, " 0%, ").concat(o, "cc 100%)")
                                    }
                                })
                            }), (0, r.jsx)("span", {
                                className: "font-semibold text-sm min-w-[80px]",
                                style: {
                                    color: o,
                                    fontFamily: "'Syne', sans-serif"
                                },
                                children: y ? "Unlocked!" : "".concat(g, " / ").concat(S.requiredLeads, " completed")
                            })]
                        }), (0, r.jsx)(s.E.div, {
                            initial: {
                                opacity: 0,
                                y: 20
                            },
                            animate: {
                                opacity: 1,
                                y: 0
                            },
                            transition: {
                                delay: .22
                            },
                            children: (0, r.jsx)(l, {
                                primaryColor: o,
                                videoUrl: "https://www.youtube.com/watch?v=qjm2CUY54n0"
                            })
                        }), (0, r.jsxs)(s.E.div, {
                            initial: {
                                opacity: 0,
                                y: 20
                            },
                            animate: {
                                opacity: 1,
                                y: 0
                            },
                            transition: {
                                delay: .25
                            },
                            children: [(0, r.jsxs)("div", {
                                className: "flex items-center justify-between mb-6",
                                children: [(0, r.jsxs)("h3", {
                                    className: "text-xl font-bold flex items-center gap-3",
                                    style: {
                                        fontFamily: "'Syne', sans-serif"
                                    },
                                    children: [(0, r.jsx)("span", {
                                        className: "w-1 h-6 rounded",
                                        style: {
                                            background: "linear-gradient(135deg, ".concat(o, " 0%, ").concat(o, "cc 100%)")
                                        }
                                    }), "Available Tasks"]
                                }), (0, r.jsxs)("span", {
                                    className: "px-4 py-1.5 bg-[#1a1a24] border border-[#2a2a3a] rounded-full text-sm text-gray-400",
                                    children: [m.length, " Ways Available"]
                                })]
                            }), (0, r.jsx)("div", {
                                className: "bg-red-500/10 border border-red-500/40 rounded-xl p-4 mb-4 text-center",
                                children: (0, r.jsx)("p", {
                                    className: "text-red-400 text-sm",
                                    children: "app" === t ? (0, r.jsxs)(r.Fragment, {
                                        children: ["Complete ", S.requiredLeads, " quick tasks to verify your ", P, " version and unlock the latest working version of ", a, ".", (0, r.jsx)("strong", {
                                            className: "text-white",
                                            children: " Takes less than 2 minutes!"
                                        })]
                                    }) : (0, r.jsxs)(r.Fragment, {
                                        children: ["Complete ", S.requiredLeads, " simple tasks from the list below using your real information.", (0, r.jsx)("strong", {
                                            className: "text-white",
                                            children: " Takes less than 2 minutes!"
                                        })]
                                    })
                                })
                            }), (0, r.jsxs)("div", {
                                className: "bg-[#1a1a24] border border-[#2a2a3a] rounded-xl p-4 mb-6",
                                children: [(0, r.jsx)("div", {
                                    className: "text-center text-sm font-semibold mb-3",
                                    style: {
                                        fontFamily: "'Syne', sans-serif"
                                    },
                                    children: "How to complete an offer:"
                                }), (0, r.jsxs)("div", {
                                    className: "grid md:grid-cols-2 gap-3",
                                    children: [(0, r.jsxs)("div", {
                                        className: "flex items-start gap-3 p-3 bg-[#12121a] rounded-lg",
                                        children: [(0, r.jsx)("span", {
                                            className: "w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold",
                                            style: {
                                                background: o,
                                                color: "#0a0a0f"
                                            },
                                            children: "1"
                                        }), (0, r.jsxs)("span", {
                                            className: "text-sm text-gray-400",
                                            children: ["Click on a task below and ", (0, r.jsx)("strong", {
                                                className: "text-white",
                                                children: "install the app"
                                            }), " or ", (0, r.jsx)("strong", {
                                                className: "text-white",
                                                children: "complete the survey"
                                            })]
                                        })]
                                    }), (0, r.jsxs)("div", {
                                        className: "flex items-start gap-3 p-3 bg-[#12121a] rounded-lg",
                                        children: [(0, r.jsx)("span", {
                                            className: "w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold",
                                            style: {
                                                background: o,
                                                color: "#0a0a0f"
                                            },
                                            children: "2"
                                        }), (0, r.jsxs)("span", {
                                            className: "text-sm text-gray-400",
                                            children: ["Follow the requirement ", (0, r.jsx)("span", {
                                                style: {
                                                    color: o
                                                },
                                                children: '(e.g. "Install + collect 15K coins")'
                                            })]
                                        })]
                                    })]
                                }), (0, r.jsxs)("div", {
                                    className: "mt-3 space-y-2",
                                    children: [(0, r.jsxs)("div", {
                                        className: "flex items-center gap-2 p-3 rounded-lg",
                                        style: {
                                            background: "".concat(o, "10"),
                                            border: "1px solid ".concat(o, "30")
                                        },
                                        children: [(0, r.jsx)("span", {
                                            children: "\uD83D\uDCA1"
                                        }), (0, r.jsx)("span", {
                                            className: "text-sm",
                                            style: {
                                                color: o
                                            },
                                            children: "If you complete surveys, use real email because you will need to verify it"
                                        })]
                                    }), (0, r.jsxs)("div", {
                                        className: "flex items-center gap-2 p-3 rounded-lg",
                                        style: {
                                            background: "".concat(o, "15"),
                                            border: "1px solid ".concat(o, "50")
                                        },
                                        children: [(0, r.jsx)("span", {
                                            children: "⚡"
                                        }), (0, r.jsxs)("span", {
                                            className: "text-sm",
                                            style: {
                                                color: o
                                            },
                                            children: [(0, r.jsx)("strong", {
                                                className: "text-white",
                                                children: "Bonus tip:"
                                            }), " Completing one app and one survey is fastest!"]
                                        })]
                                    })]
                                })]
                            }), (0, r.jsx)("div", {
                                className: "space-y-3",
                                children: f ? Array.from({
                                    length: 3
                                }).map((e, t) => (0, r.jsx)("div", {
                                    className: "h-20 bg-[#1a1a24] rounded-xl animate-pulse"
                                }, t)) : m.length > 0 ? m.map((e, t) => (0, r.jsxs)(s.E.a, {
                                    href: e.link,
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    initial: {
                                        opacity: 0,
                                        x: -20
                                    },
                                    animate: {
                                        opacity: 1,
                                        x: 0
                                    },
                                    transition: {
                                        delay: .3 + .1 * t
                                    },
                                    className: "offer-card-real flex items-center gap-4 p-4 bg-[#1a1a24] border border-[#2a2a3a] rounded-xl hover:border-opacity-100 transition-all group cursor-pointer",
                                    style: {
                                        "--hover-color": o
                                    },
                                    onMouseEnter: e => {
                                        e.currentTarget.style.borderColor = "#FFD93D", e.currentTarget.style.background = "rgba(255, 217, 61, 0.05)", e.currentTarget.style.transform = "translateX(5px)"
                                    },
                                    onMouseLeave: e => {
                                        e.currentTarget.style.borderColor = "#2a2a3a", e.currentTarget.style.background = "rgba(26, 26, 36, 1)", e.currentTarget.style.transform = "translateX(0)"
                                    },
                                    children: [e.picture ? (0, r.jsx)("img", {
                                        src: e.picture,
                                        alt: "",
                                        className: "w-[50px] h-[50px] rounded-xl object-cover flex-shrink-0 bg-white/5",
                                        onError: e => {
                                            e.target.style.display = "none"
                                        }
                                    }) : (0, r.jsx)("div", {
                                        className: "w-[50px] h-[50px] rounded-xl bg-[#12121a] border border-[#2a2a3a] flex items-center justify-center flex-shrink-0",
                                        children: (0, r.jsx)("span", {
                                            className: "font-bold text-lg",
                                            style: {
                                                color: "#FFD93D",
                                                fontFamily: "'Syne', sans-serif"
                                            },
                                            children: t + 1
                                        })
                                    }), (0, r.jsxs)("div", {
                                        className: "flex-1 min-w-0",
                                        children: [(0, r.jsx)("div", {
                                            className: "font-semibold text-white mb-1",
                                            children: e.name_short || e.name
                                        }), (0, r.jsx)("div", {
                                            className: "text-sm text-white/60 leading-relaxed",
                                            style: {
                                                wordWrap: "break-word",
                                                whiteSpace: "normal"
                                            },
                                            children: e.adcopy || "Complete this offer to unlock"
                                        })]
                                    }), (0, r.jsx)("div", {
                                        className: "offer-go-btn w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-all",
                                        style: {
                                            background: "rgba(255, 217, 61, 0.2)"
                                        },
                                        children: (0, r.jsx)("svg", {
                                            className: "w-5 h-5",
                                            style: {
                                                stroke: "#FFD93D"
                                            },
                                            fill: "none",
                                            viewBox: "0 0 24 24",
                                            strokeWidth: 2,
                                            children: (0, r.jsx)("path", {
                                                strokeLinecap: "round",
                                                strokeLinejoin: "round",
                                                d: "M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                                            })
                                        })
                                    })]
                                }, e.offerid || t)) : (0, r.jsx)("div", {
                                    className: "text-center text-gray-400 py-10",
                                    children: "No offers available at the moment. Please try again later."
                                })
                            })]
                        })]
                    })]
                })
            }
        },
        1913: function(e, t, a) {
            a.d(t, {
                A: function() {
                    return s
                }
            });
            var r = a(7437),
                n = a(4508);

            function s(e) {
                let {
                    color: t,
                    variant: a = "default",
                    className: s,
                    children: i,
                    ...l
                } = e;
                return (0, r.jsx)("button", {
                    className: (0, n.cn)("px-6 py-3 rounded-lg font-semibold transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed", "default" === a && "text-white shadow-lg hover:shadow-xl", "outline" === a && "border-2", s),
                    style: "default" === a ? {
                        background: (0, n.uI)(t),
                        boxShadow: "0 4px 14px 0 rgba(".concat(parseInt(t.slice(1, 3), 16), ", ").concat(parseInt(t.slice(3, 5), 16), ", ").concat(parseInt(t.slice(5, 7), 16), ", 0.4)")
                    } : {
                        borderColor: t,
                        color: t
                    },
                    ...l,
                    children: i
                })
            }
        },
        5613: function(e, t, a) {
            a.d(t, {
                Cd: function() {
                    return c
                },
                X: function() {
                    return d
                },
                bZ: function() {
                    return o
                }
            });
            var r = a(7437),
                n = a(2265),
                s = a(535),
                i = a(4508);
            let l = (0, s.j)("relative w-full rounded-lg border p-4 [&>svg~*]:pl-7 [&>svg+div]:translate-y-[-3px] [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4 [&>svg]:text-foreground", {
                    variants: {
                        variant: {
                            default: "bg-background text-foreground",
                            destructive: "border-destructive/50 text-destructive dark:border-destructive [&>svg]:text-destructive"
                        }
                    },
                    defaultVariants: {
                        variant: "default"
                    }
                }),
                o = n.forwardRef((e, t) => {
                    let {
                        className: a,
                        variant: n,
                        ...s
                    } = e;
                    return (0, r.jsx)("div", {
                        ref: t,
                        role: "alert",
                        className: (0, i.cn)(l({
                            variant: n
                        }), a),
                        ...s
                    })
                });
            o.displayName = "Alert";
            let c = n.forwardRef((e, t) => {
                let {
                    className: a,
                    ...n
                } = e;
                return (0, r.jsx)("h5", {
                    ref: t,
                    className: (0, i.cn)("mb-1 font-medium leading-none tracking-tight", a),
                    ...n
                })
            });
            c.displayName = "AlertTitle";
            let d = n.forwardRef((e, t) => {
                let {
                    className: a,
                    ...n
                } = e;
                return (0, r.jsx)("div", {
                    ref: t,
                    className: (0, i.cn)("text-sm [&_p]:leading-relaxed", a),
                    ...n
                })
            });
            d.displayName = "AlertDescription"
        },
        2759: function(e, t, a) {
            a.d(t, {
                E: function() {
                    return i
                }
            });
            var r = a(7437),
                n = a(2265),
                s = a(4508);
            let i = n.forwardRef((e, t) => {
                let {
                    className: a,
                    value: n = 0,
                    color: i = "#8b5cf6",
                    ...l
                } = e;
                return (0, r.jsx)("div", {
                    ref: t,
                    className: (0, s.cn)("relative h-4 w-full overflow-hidden rounded-full bg-gray-700", a),
                    ...l,
                    children: (0, r.jsx)("div", {
                        className: "h-full transition-all duration-300 ease-in-out",
                        style: {
                            width: "".concat(Math.min(100, Math.max(0, n)), "%"),
                            background: "linear-gradient(to right, ".concat(i, ", ").concat(i, "dd)")
                        }
                    })
                })
            });
            i.displayName = "Progress"
        },
        3548: function(e, t, a) {
            a.d(t, {
                X: function() {
                    return r
                }
            });

            function r(e, t) {
                let a, r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "game",
                    n = "game" === r ? "/game" : "/app";
                switch (t) {
                    case "view":
                    default:
                        a = "".concat(n, "/").concat(e);
                        break;
                    case "username":
                        a = "".concat(n, "/").concat(e, "/username");
                        break;
                    case "device":
                        a = "".concat(n, "/").concat(e, "/device");
                        break;
                    case "resources":
                        a = "".concat(n, "/").concat(e, "/resources");
                        break;
                    case "generating":
                        a = "".concat(n, "/").concat(e, "/generating");
                        break;
                    case "locker":
                        a = "".concat(n, "/").concat(e, "/locker");
                        break;
                    case "platform":
                        a = "".concat(n, "/").concat(e, "/platform");
                        break;
                    case "preparing":
                        a = "".concat(n, "/").concat(e, "/preparing");
                        break;
                    case "download":
                        a = "".concat(n, "/").concat(e, "/download")
                }
                window.umami && (window.umami.track(r => ({ ...r,
                    url: a,
                    title: "".concat(e, " - ").concat(t)
                })), console.log("\uD83D\uDCCA Analytics (Page): ".concat(a)))
            }
        },
        2141: function(e, t, a) {
            a.d(t, {
                O: function() {
                    return s
                }
            });
            class r {
                from(e) {
                    return new n(e)
                }
            }
            class n {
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
                            a = [];
                        for (let r of t) {
                            let t = await fetch(e, {
                                method: "POST",
                                headers: {
                                    "Content-Type": "application/json"
                                },
                                body: JSON.stringify(r)
                            });
                            if (!t.ok) {
                                let e = await t.json();
                                return {
                                    data: null,
                                    error: Error(e.error || "Insert failed")
                                }
                            }
                            a.push(await t.json())
                        }
                        return {
                            data: a,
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
                            let a = { ...this.pendingData
                            };
                            "game_id" === e.column && (a.game_id = e.value), "app_id" === e.column && (a.app_id = e.value);
                            let r = await fetch(t, {
                                method: "PUT",
                                headers: {
                                    "Content-Type": "application/json"
                                },
                                body: JSON.stringify(a)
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
                        let a = await fetch(t, {
                            method: "PUT",
                            headers: {
                                "Content-Type": "application/json"
                            },
                            body: JSON.stringify(this.pendingData)
                        });
                        if (!a.ok) {
                            let e = await a.json();
                            return {
                                data: null,
                                error: Error(e.error || "Update failed")
                            }
                        }
                        return {
                            data: await a.json(),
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
                        let a = await fetch(t, {
                            method: "DELETE"
                        });
                        if (!a.ok) {
                            let e = await a.json();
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
                            a = !1;
                        for (let r of this.filters)
                            if ("eq" === r.type) "id" === r.column ? (e = "".concat(e, "/").concat(r.value), a = !0) : "game_id" === r.column ? t.set("game_id", r.value) : "app_id" === r.column && t.set("app_id", r.value);
                            else if ("ilike" === r.type && "name" === r.column) {
                            let e = r.value.replace(/%/g, "");
                            t.set("search", e)
                        }
                        if ("delivery_settings" === this.table) {
                            e = "/api/settings/delivery";
                            let a = this.filters.find(e => "game_id" === e.column);
                            a && t.set("game_id", a.value)
                        } else if ("app_delivery_settings" === this.table) {
                            e = "/api/settings/delivery";
                            let a = this.filters.find(e => "app_id" === e.column);
                            a && t.set("app_id", a.value)
                        } else "global_settings" === this.table && (e = "/api/settings");
                        let r = t.toString(),
                            n = r && !a ? "".concat(e, "?").concat(r) : e,
                            s = await fetch(n);
                        if (!s.ok) {
                            if (404 === s.status) return {
                                data: this.singleResult ? null : [],
                                error: null,
                                count: 0
                            };
                            let e = await s.json();
                            return {
                                data: null,
                                error: Error(e.error || "Fetch failed")
                            }
                        }
                        let i = await s.json(),
                            l = null;
                        return "exact" === this.selectOptions.count && (l = Array.isArray(i) ? i.length : i ? 1 : 0), this.limitCount && Array.isArray(i) && (i = i.slice(0, this.limitCount)), this.singleResult && Array.isArray(i) && (i = i[0] || null), {
                            data: i,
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
            let s = new r
        },
        4508: function(e, t, a) {
            a.d(t, {
                $t: function() {
                    return c
                },
                Tf: function() {
                    return l
                },
                Uc: function() {
                    return o
                },
                cn: function() {
                    return s
                },
                uI: function() {
                    return i
                }
            });
            var r = a(1994),
                n = a(3335);

            function s() {
                for (var e = arguments.length, t = Array(e), a = 0; a < e; a++) t[a] = arguments[a];
                return (0, n.m6)((0, r.W)(t))
            }

            function i(e) {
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

            function c() {
                return Math.floor(9 * Math.random()) + 12
            }
        }
    }
]);