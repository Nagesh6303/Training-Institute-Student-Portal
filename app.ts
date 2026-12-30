// =====================================
// PAGE NAVIGATION
// =====================================

type PageId = "dashboard" | "registration" | "students" | "courses";

const pageIds: PageId[] = [
    "dashboard",
    "registration",
    "students",
    "courses"
];

function showPage(pageId: PageId): void {

    pageIds.forEach((id) => {
        const section = document.getElementById(id);

        if (section) {
            section.classList.toggle(
                "active-page",
                id === pageId
            );
        }
    });

    document.querySelectorAll<HTMLAnchorElement>(
        ".nav-link[data-page]"
    ).forEach((link) => {
        link.classList.toggle(
            "active",
            link.dataset.page === pageId
        );
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll<HTMLAnchorElement>(
    ".nav-link[data-page]"
).forEach((link) => {

    link.addEventListener("click", (event) => {
        event.preventDefault();

        const page = link.dataset.page;

        if (pageIds.includes(page as PageId)) {
            showPage(page as PageId);
        }
    });
});

// Show Dashboard by default
showPage("dashboard");