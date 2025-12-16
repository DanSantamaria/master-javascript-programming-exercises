let currentInventory = [
  {
    name: 'Brunello Cucinelli',
    shoes: [
      { name: 'tasselled black low-top lace-up', price: 1000 },
      { name: 'tasselled green low-top lace-up', price: 1100 },
      { name: 'plain beige suede moccasin', price: 950 },
      { name: 'plain olive suede moccasin', price: 1050 },
    ],
  },
  {
    name: 'Gucci',
    shoes: [
      { name: 'red leather laced sneakers', price: 800 },
      { name: 'black leather laced sneakers', price: 900 },
    ],
  },
];

function renderAverageCostPerDesigner(inventory) {
    // your code here
    let result = [];
  
    for(let i = 0; i < inventory.length; i++) {
      let sumPrice = 0;
      let length = inventory[i].shoes.length; 
      
      for(let j = 0; j < inventory[i].shoes.length; j++) {
        sumPrice += inventory[i].shoes[j].price;
      }
        
      let average =  sumPrice / length;
      
      result.push({
        name: inventory[i].name,
        averagePrice: average
      })
    }
    return result;

}

console.log(renderAverageCostPerDesigner(currentInventory));
