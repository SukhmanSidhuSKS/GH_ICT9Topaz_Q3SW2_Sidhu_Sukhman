// Computing the Product Locator
function compute_product(){
    let base = Number(document.getElementById('base').value);
    let height = Number(document.getElementById('height').value);
    let area = base * height / 2;

    document.getElementById('output').innerHTML = 'The Area of the Triangle is ' + area;

}