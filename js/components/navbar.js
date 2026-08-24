// =========================================================
// CERTIFY NAVBAR
// JavaScript Controlled Navbar
// =========================================================

export function initNavbar() {

    console.log("Initializing Navbar...");


    // =====================================================
    // CREATE NAVBAR
    // =====================================================

    const navbar = document.createElement("nav");

    navbar.className = "certify-navbar";


    // =====================================================
    // NAVBAR INNER
    // =====================================================

    const navbarInner =
        document.createElement("div");

    navbarInner.className =
        "certify-navbar-inner";


    // =====================================================
    // NAVBAR TOP
    // =====================================================

    const navbarTop =
        document.createElement("div");

    navbarTop.className =
        "certify-navbar-top";


    // =====================================================
    // BRAND
    // =====================================================

    const brand =
        document.createElement("a");

    brand.href = "index.html";

    brand.textContent = "CERTIFY";

    brand.className =
        "certify-brand";


    // =====================================================
    // NAV MENU
    // =====================================================

    const navMenu =
        document.createElement("div");

    navMenu.className =
        "certify-nav-menu";


    // =====================================================
    // NAVIGATION DATA
    // =====================================================

    const navigation = [

        {
            title: "HOME",
            detail: "Platform Overview",
            href: "index.html"
        },

        {
            title: "VERIFY",
            detail: "Validate Certificate",
            href: "pages/verifier.html"
        },

        {
            title: "INSTITUTION",
            detail: "Institution Portal",
            href: "pages/login.html"
        }

    ];


    // =====================================================
    // CREATE NAV ITEMS
    // =====================================================

    navigation.forEach((item) => {

        const navItem =
            document.createElement("a");

        navItem.href = item.href;

        navItem.className =
            "certify-nav-item";


        const title =
            document.createElement("span");

        title.className =
            "certify-nav-title";

        title.textContent =
            item.title;


        const detail =
            document.createElement("span");

        detail.className =
            "certify-nav-detail";

        detail.textContent =
            item.detail;


        navItem.appendChild(title);

        navItem.appendChild(detail);

        navMenu.appendChild(navItem);


        // =================================================
        // HOVER
        // =================================================

        navItem.addEventListener(
            "mouseenter",
            () => {

                // Remove active from all
                navMenu
                    .querySelectorAll(
                        ".certify-nav-item"
                    )
                    .forEach((item) => {

                        item.classList.remove(
                            "active"
                        );

                    });


                // Activate current
                navItem.classList.add(
                    "active"
                );


                // Expand navbar
                navbarInner.classList.add(
                    "expanded"
                );

            }
        );

    });


    // =====================================================
    // SIGN IN BUTTON
    // =====================================================

    const signIn =
        document.createElement("a");

    signIn.href =
        "pages/login.html";

    signIn.textContent =
        "SIGN IN";

    signIn.className =
        "certify-signin";


    // =====================================================
    // BUILD NAVBAR
    // =====================================================

    navbarTop.appendChild(brand);

    navbarTop.appendChild(navMenu);

    navbarTop.appendChild(signIn);

    navbarInner.appendChild(navbarTop);

    navbar.appendChild(navbarInner);


    // =====================================================
    // INSERT INTO PAGE
    // =====================================================

    document.body.appendChild(navbar);


    // =====================================================
    // NAVBAR MOUSE LEAVE
    // =====================================================

    navbar.addEventListener(
        "mouseleave",
        () => {

            navMenu
                .querySelectorAll(
                    ".certify-nav-item"
                )
                .forEach((item) => {

                    item.classList.remove(
                        "active"
                    );

                });


            navbarInner.classList.remove(
                "expanded"
            );

        }
    );


    // =====================================================
    // JAVASCRIPT STYLES
    // =====================================================

    injectNavbarStyles();


    console.log(
        "Navbar initialized successfully"
    );

}


// =========================================================
// NAVBAR STYLES
// =========================================================

function injectNavbarStyles() {

    // Prevent duplicate style
    if (
        document.getElementById(
            "certify-navbar-styles"
        )
    ) {
        return;
    }


    const style =
        document.createElement("style");

    style.id =
        "certify-navbar-styles";


    style.textContent = `

        /* ================================================
           NAVBAR
        ================================================= */

        .certify-navbar {

            position: absolute;

            top: 22px;

            left: 50%;

            transform: translateX(-50%);

            width: min(
                820px,
                calc(100% - 40px)
            );

            z-index: 9999;

            pointer-events: none;

        }


        /* ================================================
           INNER
        ================================================= */

        .certify-navbar-inner {

            position: relative;

            width: 100%;

            min-height: 58px;

            padding: 7px 9px;

            border-radius: 18px;

            background:
                rgba(
                    255,
                    255,
                    255,
                    0.18
                );

            backdrop-filter:
                blur(16px);

            -webkit-backdrop-filter:
                blur(16px);

            border:
                1px solid
                rgba(
                    255,
                    255,
                    255,
                    0.40
                );

            box-shadow:
                0 10px 35px
                rgba(
                    0,
                    0,
                    0,
                    0.10
                );

            transition:
                padding-bottom 0.3s ease,
                background 0.3s ease,
                box-shadow 0.3s ease;

            pointer-events: auto;

        }


        /* ================================================
           TOP ROW
        ================================================= */

        .certify-navbar-top {

            display: flex;

            align-items: center;

            justify-content:
                space-between;

            width: 100%;

            gap: 14px;

        }


        /* ================================================
           BRAND
        ================================================= */

        .certify-brand {

            color: #111111;

            text-decoration: none;

            font-size: 0.82rem;

            font-weight: 800;

            letter-spacing: 0.14em;

            white-space: nowrap;

            padding: 0 14px;

        }


        /* ================================================
           MENU
        ================================================= */

        .certify-nav-menu {

            display: flex;

            align-items: center;

            justify-content: center;

            gap: 4px;

            flex: 1;

        }


        /* ================================================
           NAV ITEM
        ================================================= */

        .certify-nav-item {

            position: relative;

            display: flex;

            align-items: center;

            justify-content: center;

            min-height: 42px;

            padding: 0 14px;

            border-radius: 11px;

            color: #111111;

            text-decoration: none;

            transition:
                background 0.25s ease,
                transform 0.25s ease;

        }


        /* ================================================
           TITLE
        ================================================= */

        .certify-nav-title {

            font-size: 0.68rem;

            font-weight: 700;

            letter-spacing: 0.13em;

            white-space: nowrap;

        }


        /* ================================================
           DETAIL
        ================================================= */

        .certify-nav-detail {

            position: absolute;

            top: calc(100% + 10px);

            left: 50%;

            transform:
                translateX(-50%)
                translateY(-8px);

            padding: 8px 14px;

            border-radius: 9px;

            background:
                rgba(
                    255,
                    255,
                    255,
                    0.60
                );

            backdrop-filter:
                blur(12px);

            -webkit-backdrop-filter:
                blur(12px);

            border:
                1px solid
                rgba(
                    255,
                    255,
                    255,
                    0.45
                );

            box-shadow:
                0 8px 25px
                rgba(
                    0,
                    0,
                    0,
                    0.08
                );

            font-size: 0.68rem;

            color: #222222;

            white-space: nowrap;

            opacity: 0;

            visibility: hidden;

            pointer-events: none;

            transition:
                opacity 0.25s ease,
                transform 0.3s ease;

        }


        /* ================================================
           ACTIVE
        ================================================= */

        .certify-nav-item.active {

            background:
                rgba(
                    255,
                    255,
                    255,
                    0.30
                );

            transform:
                translateY(-1px);

        }


        .certify-nav-item.active
        .certify-nav-detail {

            opacity: 1;

            visibility: visible;

            transform:
                translateX(-50%)
                translateY(0);

        }


        /* ================================================
           EXPANDED
        ================================================= */

        .certify-navbar-inner.expanded {

            padding-bottom: 58px;

            background:
                rgba(
                    255,
                    255,
                    255,
                    0.23
                );

            box-shadow:
                0 16px 50px
                rgba(
                    0,
                    0,
                    0,
                    0.13
                );

        }


        .certify-navbar-inner.expanded
        .certify-navbar-top {

            position: absolute;

            top: 7px;

            left: 9px;

            width:
                calc(100% - 18px);

        }


        /* ================================================
           SIGN IN
        ================================================= */

        .certify-signin {

            display: inline-flex;

            align-items: center;

            justify-content: center;

            min-height: 40px;

            padding: 0 17px;

            border-radius: 10px;

            background: #15803d;

            border:
                1px solid
                #15803d;

            color: white;

            font-size: 0.68rem;

            font-weight: 700;

            letter-spacing: 0.10em;

            text-decoration: none;

            white-space: nowrap;

            transition:
                background 0.25s ease,
                transform 0.25s ease,
                box-shadow 0.25s ease;

        }


        .certify-signin:hover {

            background: #166534;

            transform:
                translateY(-1px);

            box-shadow:
                0 6px 18px
                rgba(
                    21,
                    128,
                    61,
                    0.25
                );

        }


        /* ================================================
           MOBILE
        ================================================= */

        @media (max-width: 768px) {

            .certify-navbar {

                top: 14px;

                width:
                    calc(100% - 24px);

            }


            .certify-navbar-top {

                gap: 5px;

            }


            .certify-brand {

                font-size: 0.68rem;

                padding: 0 7px;

            }


            .certify-nav-item {

                padding: 0 7px;

                min-height: 38px;

            }


            .certify-nav-title {

                font-size: 0.55rem;

            }


            .certify-signin {

                min-height: 36px;

                padding: 0 9px;

                font-size: 0.55rem;

            }

        }

    `;


    document.head.appendChild(style);

}