 function showProducts() {
            const products = [
             {name :"laptop",test:"laptop-1","img":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtHyQ4-swhNvCV2lm142jxwj7AfX880takXQ&s"},
             {name: "car",test:"car-1","img":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtHyQ4-swhNvCV2lm142jxwj7AfX880takXQ&s"},
             {name:"bag",test:"bag-1","img":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtHyQ4-swhNvCV2lm142jxwj7AfX880takXQ&s"},
            ];

            const container = document.querySelector("#output");

            container.innerHTML = products
                .map(p => `
                    <div>
                        <p>Name: ${p.name}</p>
                        <p>Rating: ${p.rate}</p>
                        <p>Price: ${p.price}</p>
                        <hr>
                    </div>
                `)
                .join("");
        }

        showProducts();