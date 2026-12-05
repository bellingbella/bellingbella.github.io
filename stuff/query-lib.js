const redirective_menu_item = document.querySelectorAll('redirective-menu-item[t="ld"]');

function readQuery(key) {
    const params = new URLSearchParams(window.location.search);
    return params.get(key);       
}

function setQuery(key, value) {
    const url = new URL(window.location.href);
    url.searchParams.set(key, value);
    window.history.pushState({}, '', url);   
}

function installPage(page) {
    
    const pageLoader = document.getElementById('page_loader');
    const searchedPage = document.querySelector(`page[location="${page}"]`);
    pageLoader.innerHTML = '';
    if (searchedPage == null || searchedPage == undefined) {
        installPage('content-error');
    }
    pageLoader.innerHTML = searchedPage.innerHTML;
    setQuery('page', page);
}

(() => {
    if (readQuery('page') == null || readQuery('page') == undefined) installPage('home');
    else installPage(readQuery('page'));
})();

redirective_menu_item.forEach(q => {
    q.addEventListener('click', (event) => {
        installPage(q.innerText.replace('\\', ''));
    })
});