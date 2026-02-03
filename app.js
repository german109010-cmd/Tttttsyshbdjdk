function initPageScripts(page){
    console.log("Loaded page:", page);
}

document.addEventListener('click', e => {
    const link = e.target.closest('[data-nav]');
    if(link){
        e.preventDefault();
        Router.go(link.dataset.nav);
    }
});