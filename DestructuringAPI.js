//Hàm lấy sản phẩm từ API
async function fetchProduct() {
    try {
        const response = await fetch('https://656ca88ee1e03bfd572e9c16.mockapi.io/products') //Lay URL thuc te
        const product = await response.json(); //Chuyen du lieu ve dang JSON

        //Use destructuring to extract specific fields from each product
        const { id, name, price, features } = product;
        console.log(product);

        //clone sản phẩm và thêm thuộc tính mới

        const clonedProducts = {
            id,
            name,
            price,
            features: {
                ...features, //Sao chep tat ca cac thuoc tinh trong features
                warranty: '2 years', //Them thuoc tinh moi
            },
        };
            console.log('clonedProducts: ', clonedProducts);
    } catch (error) {
        console.error('Error fetching products:', error);
    }
}


//Gọi hàm để thực thi
fetchProduct();