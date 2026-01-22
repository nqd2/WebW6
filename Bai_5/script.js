// chờ DOM load xong
document.addEventListener('DOMContentLoaded', function() {
    // lấy các phần tử cần thiết
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    const addProductBtn = document.getElementById('addProductBtn');
    const addProductForm = document.getElementById('addProductForm');
    const cancelBtn = document.getElementById('cancelBtn');
    const newProductForm = document.getElementById('newProductForm');
    
    // mảng lưu trữ dữ liệu sản phẩm
    let productsData = [];
    
    // hàm lấy tất cả sản phẩm
    function getAllProductItems() {
        return document.querySelectorAll('.product-item');
    }
    
    let productItems = getAllProductItems();

    // hàm lưu sản phẩm vào localStorage
    function saveProductsToLocalStorage() {
        localStorage.setItem('products', JSON.stringify(productsData));
    }

    // hàm load sản phẩm từ localStorage
    function loadProductsFromLocalStorage() {
        const savedProducts = localStorage.getItem('products');
        if (savedProducts) {
            productsData = JSON.parse(savedProducts);
            return true;
        }
        return false;
    }

    // hàm tạo phần tử sản phẩm từ dữ liệu
    function createProductElement(product) {
        const newProduct = document.createElement('article');
        newProduct.className = 'product-item';
        newProduct.innerHTML = `
            <h3 class="product-name">${product.name}</h3>
            <img src="${product.image}" alt="${product.name}" width="150">
            <p>Mô tả: ${product.description}</p>
            <p>Giá: <strong>${product.price}</strong></p>
        `;
        return newProduct;
    }

    // hàm kiểm tra sản phẩm đã tồn tại trong HTML chưa
    function productExistsInHTML(productName) {
        const existingProducts = getAllProductItems();
        for (let i = 0; i < existingProducts.length; i++) {
            const nameEl = existingProducts[i].querySelector('.product-name');
            if (nameEl && nameEl.textContent.trim() === productName.trim()) {
                return true;
            }
        }
        return false;
    }

    // hàm load và hiển thị sản phẩm từ localStorage
    function loadAndDisplayProductsFromStorage() {
        if (loadProductsFromLocalStorage() && productsData.length > 0) {
            // lấy danh sách sản phẩm đầu tiên để thêm vào
            const firstProductList = document.querySelector('.product-list');
            if (firstProductList) {
                // thêm các sản phẩm từ localStorage vào đầu danh sách (chỉ những sản phẩm chưa có trong HTML)
                productsData.forEach(function(productData) {
                    // chỉ thêm nếu sản phẩm chưa tồn tại trong HTML
                    if (!productExistsInHTML(productData.name)) {
                        const productElement = createProductElement(productData);
                        firstProductList.insertBefore(productElement, firstProductList.firstChild);
                    }
                });
            }
            // cập nhật lại danh sách productItems
            productItems = getAllProductItems();
        }
    }

    // khởi tạo: load dữ liệu từ localStorage khi trang load
    function initializeProducts() {
        loadAndDisplayProductsFromStorage();
    }

    // khởi tạo khi trang load
    initializeProducts();

    // xử lý sự kiện tìm kiếm
    function handleSearch() {
        const searchTerm = searchInput.value.toLowerCase().trim(); // lấy từ khóa và chuyển về chữ thường
        
        // duyệt qua tất cả sản phẩm
        productItems.forEach(function(item) {
            const productName = item.querySelector('.product-name');
            if (productName) {
                const nameText = productName.textContent.toLowerCase();
                
                // kiểm tra tên sản phẩm có chứa từ khóa không
                if (nameText.includes(searchTerm)) {
                    item.style.display = ''; // hiển thị sản phẩm
                } else {
                    item.style.display = 'none'; // ẩn sản phẩm
                }
            }
        });
    }

    // gắn sự kiện click cho nút tìm kiếm
    if (searchBtn) {
        searchBtn.addEventListener('click', handleSearch);
    }

    // gắn sự kiện keyup cho ô nhập tìm kiếm (tìm khi gõ)
    if (searchInput) {
        searchInput.addEventListener('keyup', handleSearch);
    }

    // xử lý sự kiện toggle form thêm sản phẩm
    function toggleAddProductForm() {
        if (addProductForm) {
            addProductForm.classList.toggle('hidden'); // toggle class hidden
        }
    }

    // gắn sự kiện click cho nút thêm sản phẩm
    if (addProductBtn) {
        addProductBtn.addEventListener('click', toggleAddProductForm);
    }

    // xử lý nút hủy
    if (cancelBtn) {
        cancelBtn.addEventListener('click', function() {
            if (addProductForm) {
                addProductForm.classList.add('hidden'); // ẩn form
            }
            // reset form
            if (newProductForm) {
                newProductForm.reset();
            }
            // xóa thông báo lỗi
            const errorMsg = document.getElementById('errorMsg');
            if (errorMsg) {
                errorMsg.textContent = '';
            }
        });
    }

    // hàm validation dữ liệu form
    function validateProductForm() {
        const errorMsg = document.getElementById('errorMsg');
        const productName = document.getElementById('productName').value.trim();
        const productPrice = document.getElementById('productPrice').value;
        const productDescription = document.getElementById('productDescription').value.trim();
        const productImage = document.getElementById('productImage').value.trim();

        // xóa thông báo lỗi cũ
        if (errorMsg) {
            errorMsg.textContent = '';
        }

        // kiểm tra tên sản phẩm không được rỗng
        if (!productName) {
            if (errorMsg) {
                errorMsg.textContent = 'Tên sản phẩm không được để trống!';
            }
            return false;
        }

        // kiểm tra giá phải là số hợp lệ và lớn hơn 0
        const price = parseFloat(productPrice);
        if (isNaN(price) || price <= 0) {
            if (errorMsg) {
                errorMsg.textContent = 'Giá phải là số hợp lệ và lớn hơn 0!';
            }
            return false;
        }

        // kiểm tra mô tả không quá ngắn (ít nhất 10 ký tự)
        if (productDescription.length < 10) {
            if (errorMsg) {
                errorMsg.textContent = 'Mô tả phải có ít nhất 10 ký tự!';
            }
            return false;
        }

        // kiểm tra URL hình ảnh không được rỗng
        if (!productImage) {
            if (errorMsg) {
                errorMsg.textContent = 'URL hình ảnh không được để trống!';
            }
            return false;
        }

        return true;
    }

    // xử lý submit form thêm sản phẩm
    if (newProductForm) {
        newProductForm.addEventListener('submit', function(e) {
            e.preventDefault(); // ngăn form submit mặc định
            
            // validation dữ liệu
            if (!validateProductForm()) {
                return; // dừng lại nếu validation thất bại
            }
            
            // lấy giá trị từ form
            const productName = document.getElementById('productName').value.trim();
            const productImage = document.getElementById('productImage').value.trim();
            const productDescription = document.getElementById('productDescription').value.trim();
            const productPrice = parseFloat(document.getElementById('productPrice').value);
            
            // format giá với dấu phẩy
            const formattedPrice = productPrice.toLocaleString('vi-VN') + ' VNĐ';

            // tạo đối tượng sản phẩm mới
            const newProductData = {
                name: productName,
                image: productImage,
                description: productDescription,
                price: formattedPrice
            };

            // thêm vào đầu mảng dữ liệu
            productsData.unshift(newProductData);

            // lưu vào localStorage
            saveProductsToLocalStorage();

            // tạo phần tử HTML mới
            const newProduct = createProductElement(newProductData);

            // thêm sản phẩm vào đầu danh sách đầu tiên (section CPU)
            const firstProductList = document.querySelector('.product-list');
            if (firstProductList) {
                firstProductList.insertBefore(newProduct, firstProductList.firstChild);
            }

            // cập nhật lại danh sách productItems để tìm kiếm hoạt động với sản phẩm mới
            productItems = getAllProductItems();

            // reset form và ẩn form
            newProductForm.reset();
            const errorMsg = document.getElementById('errorMsg');
            if (errorMsg) {
                errorMsg.textContent = '';
            }
            addProductForm.classList.add('hidden');
            
            // nếu đang có từ khóa tìm kiếm, thực hiện tìm lại
            if (searchInput && searchInput.value.trim() !== '') {
                handleSearch();
            }
        });
    }
});
