// Objects - Collection of kye-value pair inside the {key:value}

// {name: "Rahul", age : 30}

// Key inside the object internally will be converted to string.

// this - It refers to the current class object

const obj = 
{
    name: "Priya",
    age: 27,
    city: "New Delhi",
    skills : ["TS", "JS"],
    fun: function(){
        console.log(this.name, obj.age, obj.skills, obj.city);
    }
}


console.log(obj.skills)
console.log(obj["city"]);
obj.fun()

const obj1 = 
{
    name: "Rahul",
    age: 29,
    city: "New Delhi",
    skills : ["TS", "JS"],
}

// class


const data1= 
[
  {
    url: 'https://rahulshettyacademy.com/client',
    username: 'testnHNK@gmail.com',
    password: 'Testing@1234',
    productName: 'ADIDAS ORIGINAL',
    successMessage: 'Product Added To Cart'
  },
  {
    url: 'https://rahulshettyacademy.com/client',
    username: 'testnHNK@gmail.com',
    password: 'Testing@1234',
    productName: 'ZARA COAT 3',
    successMessage: 'Product Added To Cart'
  },
  {
    url: 'https://rahulshettyacademy.com/client',
    username: 'testnHNK@gmail.com',
    password: 'Testing@1234',
    productName: 'iphone 13 pro',
    successMessage: 'Product Added To Cart'
  }
]

for(let ele of data1){
    console.log(ele.productName);
}

const ele = 
{
    url: 'https://rahulshettyacademy.com/client',
    username: 'testnHNK@gmail.com',
    password: 'Testing@1234',
    productName: 'ADIDAS ORIGINAL',
    successMessage: 'Product Added To Cart'
}

console.log(ele.productName);
