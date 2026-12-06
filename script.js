// ICT Coffee Shop Project — plain JavaScript, no libraries.
// A function is a group of instructions that we can call when a form changes.

// Return the text from a selected dropdown option.
function optionText(id) {
    var box = document.getElementById(id);
    return box.options[box.selectedIndex].text;
}

// Return the value of a selected radio button.
function radioValue(name) {
    var selected = document.querySelector('input[name="' + name + '"]:checked');
    return selected ? selected.value : '';
}

// Remove the price information from a dropdown label for the summary.
function simpleName(text) {
    return text.split(' (+')[0].split(' - Seasonal')[0];
}

// Calculate the coffee cost and show the customer's selected options.
function updateCoffee() {
    var drink = document.getElementById('drink');
    var size = Number(radioValue('size'));
    var drinkExtra = Number(drink.value);
    var milk = Number(document.getElementById('milk').value);
    var flavor = Number(document.getElementById('flavor').value);
    var shot = document.getElementById('shot').checked ? 100 : 0;
    var combo = Number(document.getElementById('combo').value);
    var toppings = document.querySelectorAll('.topping:checked');
    var toppingCost = 0;
    var toppingNames = [];

    for (var i = 0; i < toppings.length; i++) {
        toppingCost += Number(toppings[i].value);
        toppingNames.push(toppings[i].getAttribute('data-label'));
    }

    var extras = milk + flavor + shot + combo + toppingCost;
    var total = size + drinkExtra + extras;
    var temperature = radioValue('temperature');
    var ice = radioValue('ice');

    document.getElementById('iceBlock').style.display = temperature === 'Iced' ? 'block' : 'none';
    document.getElementById('sumDrink').textContent = optionText('drink');
    document.getElementById('sumSize').textContent = size === 300 ? 'Small' : size === 400 ? 'Medium' : 'Large';
    document.getElementById('sumMilk').textContent = simpleName(optionText('milk'));
    document.getElementById('sumSweet').textContent = radioValue('sweetness');
    document.getElementById('sumTemp').textContent = temperature === 'Iced' ? 'Iced / ' + ice + ' ice' : 'Hot';
    document.getElementById('sumFlavor').textContent = flavor === 0 ? 'None' : simpleName(optionText('flavor'));
    document.getElementById('sumShot').textContent = shot ? 'Yes' : 'No';
    document.getElementById('sumToppings').textContent = toppingNames.length ? toppingNames.join(', ') : 'None';
    document.getElementById('sumCombo').textContent = combo ? simpleName(optionText('combo')) : 'Coffee only';
    document.getElementById('sumNotes').textContent = document.getElementById('instructions').value.trim() || 'None';
    document.getElementById('sumExtras').textContent = 'Rs. ' + extras;
    document.getElementById('coffeeTotal').textContent = 'Rs. ' + total;

    return total;
}

// Prepare the bean pack summary and its sample price.
function updateBeans() {
    var price = Number(radioValue('pack'));
    var grams = price === 850 ? '250g' : price === 1550 ? '500g' : '1kg';
    var summary = optionText('beanKind') + ' · ' + optionText('roast') + ' Roast · ' +
        optionText('origin') + ' · ' + grams + ' · ' + radioValue('grind');
    document.getElementById('beanTotal').textContent = 'Rs. ' + price.toLocaleString('en-US');
    document.getElementById('beanSummary').textContent = summary;
    return price;
}

// This script is shared by all four pages. Only set up forms that exist.
var coffeeForm = document.getElementById('coffeeForm');
if (coffeeForm) {
    var fields = coffeeForm.querySelectorAll('input, select, textarea');
    for (var i = 0; i < fields.length; i++) {
        fields[i].addEventListener('change', updateCoffee);
        fields[i].addEventListener('input', updateCoffee);
    }

    // A menu item can open this page with a drink already selected.
    var params = new URLSearchParams(window.location.search);
    var drinkName = params.get('drink');
    if (drinkName) {
        var options = document.getElementById('drink').options;
        for (var j = 0; j < options.length; j++) {
            if (options[j].getAttribute('data-id') === drinkName) {
                document.getElementById('drink').selectedIndex = j;
                break;
            }
        }
    }
    if (params.get('temp') === 'iced') {
        document.querySelector('input[name="temperature"][value="Iced"]').checked = true;
    }
    if (params.get('combo') === 'cake') document.getElementById('combo').value = '250';
    if (params.get('combo') === 'sandwich') document.getElementById('combo').value = '350';
    if (params.get('flavor') === 'pumpkin') document.getElementById('flavor').value = '80';

    updateCoffee();
    document.getElementById('addCoffee').addEventListener('click', function () {
        var total = updateCoffee();
        var notice = document.getElementById('orderMessage');
        notice.textContent = 'Added to your demo order! ' + optionText('drink') +
            ' — Rs. ' + total + '. Your selections are shown above. No real order or payment was placed.';
        notice.classList.add('show');
    });
}

var beanForm = document.getElementById('beanForm');
if (beanForm) {
    var beanFields = beanForm.querySelectorAll('input, select');
    for (var k = 0; k < beanFields.length; k++) {
        beanFields[k].addEventListener('change', updateBeans);
    }
    updateBeans();
    document.getElementById('addBeans').addEventListener('click', function () {
        var total = updateBeans();
        var message = document.getElementById('beanMessage');
        message.textContent = 'Added to your demo order: ' + document.getElementById('beanSummary').textContent +
            ' — Rs. ' + total.toLocaleString('en-US') + '. No real payment was made.';
        message.classList.add('show');
    });
}
