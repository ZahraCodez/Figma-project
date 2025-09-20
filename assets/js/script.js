const themejs = document.getElementById('themejs'), ajaxURL = themejs.dataset.ajax;


if (typeof jQuery !== 'undefined') {
	jQuery(document).ready(function ($) {

		//Offcanvas mmenu
		// $('.collapse-menu li').click(function (e) {
		// 	if(this != e.target) return;
		// 	e.preventDefault();
		// 	$(this).toggleClass('item-opened').find('> ul').slideToggle();
		// });

		//Jquery comes here...
	});
}
document.getElementById("searchForm").addEventListener("submit", function (e) {
	e.preventDefault();
	let searchText = this.querySelector("input").value;

	console.log("search text :" + searchText);
	alert("فرم با موفقیت ثبت شد");
});