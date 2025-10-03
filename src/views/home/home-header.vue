<template>
      <!--==============================
    	Mobile Menu
  	============================== -->
  <div class="vs-menu-wrapper">
    <div class="vs-menu-area text-center">
      <div class="mobile-logo">
        <a href="index.html"><img src="@/assets/img/logo.svg" alt="ebukz" class="logo"></a>
        <button class="vs-menu-toggle"><i class="fal fa-times"></i></button>
      </div>
      <div class="vs-mobile-menu">
        <ul>
          <li class="menu-item-has-children">
            <a href="index.html">Home</a>
            <ul class="sub-menu">
              <li><a href="index.html">Home 1</a></li>
              <li><a href="index-2.html">Home 2</a></li>
              <li><a href="index-3.html">Home 3</a></li>
            </ul>
          </li>
          <li class="menu-item-has-children">
            <a href="shop.html">Shop</a>
            <ul class="sub-menu">
              <li><a href="shop.html">Shop</a></li>
              <li><a href="shop-sidebar.html">Shop Sidebar</a></li>
              <li><a href="shop-details.html">Shop Details</a></li>
            </ul>
          </li>
          <li class="menu-item-has-children">
            <a href="about.html">Vendor</a>
            <ul class="sub-menu">
              <li><a href="vendor.html">Vendor</a></li>
              <li><a href="vendor-details.html">Vendor Details</a></li>
            </ul>
          </li>
          <li class="menu-item-has-children mega-menu-wrap">
            <a href="#">Pages</a>
            <ul class="mega-menu">
              <li><a href="shop.html">Page List 1</a>
                <ul>
                  <li><a href="index.html">Home 1</a></li>
                  <li><a href="index-2.html">Home 2</a></li>
                  <li><a href="index-3.html">Home 3</a></li>
                  <li><a href="about.html">About</a></li>
                  <li><a href="contact.html">Contact</a></li>
                </ul>
              </li>
              <li><a href="#">Page List 2</a>
                <ul>
                  <li><a href="blog.html">Blog</a></li>
                  <li><a href="blog-sidebar.html">Blog Sidebar</a></li>
                  <li><a href="blog-sidebar-2.html">Blog Sidebar 2</a></li>
                  <li><a href="Blog-Standard.html">Blog Standard</a></li>
                  <li><a href="blog-details.html">Blog Details</a></li>
                </ul>
              </li>
              <li><a href="#">Page List 3</a>
                <ul>
                  <li><a href="cart.html">Cart</a></li>
                  <li><a href="shop.html">Shop</a></li>
                  <li><a href="shop-sidebar.html">Shop Sidebar</a></li>
                  <li><a href="shop-details.html">Shop Details</a></li>
                  <li><a href="404.html">Error Page</a></li>
                </ul>
              </li>
              <li><a href="#">Page List 4</a>
                <ul>
                  <li><a href="wishlist.html">wishlist</a></li>
                  <li><a href="checkout.html">checkout</a></li>
                  <li><a href="author.html">All Authors</a></li>
                  <li><a href="author-details.html">Author Details</a></li>
                  <li><a href="vendor.html">Vendor</a></li>
                  <li><a href="vendor-details.html">Vendor Details</a></li>
                </ul>
              </li>
            </ul>
          </li>
          <li class="menu-item-has-children">
            <a href="blog.html">Blog</a>
            <ul class="sub-menu">
              <li><a href="blog.html">Blog</a></li>
              <li><a href="blog-sidebar.html">Blog Sidebar</a></li>
              <li><a href="blog-sidebar-2.html">Blog Sidebar 2</a></li>
              <li><a href="Blog-Standard.html">Blog Standard</a></li>
              <li><a href="blog-details.html">Blog Details</a></li>
            </ul>
          </li>
          <li>
            <a href="contact.html">Contact</a>
          </li>
        </ul>
      </div>
    </div>
  </div>
  <!--==============================
    Popup Search Box
    ============================== -->
  <div class="popup-search-box d-none d-lg-block  ">
    <button class="searchClose"><i class="fal fa-times"></i></button>
    <form action="#">
      <input type="text" class="border-theme" placeholder="What are you looking for">
      <button type="submit"><i class="fal fa-search"></i></button>
    </form>
  </div>
  <!--==============================
        Header Area
    ==============================-->
  <header class="vs-header header-layout1 style2">
    <div class="header-top">
      <div class="container">
        <div class="row justify-content-md-between justify-content-center align-items-center">
          <div class="col-auto">
            <div class="header-links d-md-inline d-none">
              <ul>
                <li><i class="fa-solid fa-truck-fast"></i>Fastest Delivery In Your City</li>
              </ul>
            </div>
          </div>
          <div class="col-auto">
            <div class="header-right">
              <div class="dropdown">
                <a class="dropdown-toggle" href="#" role="button" id="dropdownMenuLink" data-bs-toggle="dropdown"
                  aria-expanded="false"><span class="globe-icon"><i class="fal fa-globe"></i></span>English</a>
                <ul class="dropdown-menu" aria-labelledby="dropdownMenuLink">
                  <li><a class="dropdown-item" href="#">Arabic</a></li>
                  <li><a class="dropdown-item" href="#">German</a></li>
                  <li><a class="dropdown-item" href="#">French</a></li>
                  <li><a class="dropdown-item" href="#">Italian</a></li>
                  <li><a class="dropdown-item" href="#">Slobac</a></li>
                  <li><a class="dropdown-item" href="#">Russian</a></li>
                  <li><a class="dropdown-item" href="#">Spanish</a></li>
                </ul>
              </div>
              <div class="header-social">
                <a href="#"><i class="fab fa-facebook-f"></i></a>
                <a href="#"><i class="fa-brands fa-x-twitter"></i></a>
                <a href="#"><i class="fab fa-instagram"></i></a>
                <a href="#"><i class="fab fa-youtube"></i></a>
              </div>
              <div class="user-login">
                <a href="#"><i class="fa-solid fa-user"></i></a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="header-middle">
      <div class="container">
        <div class="row justify-content-sm-between justify-content-center align-items-center gx-sm-0">
          <div class="col-auto">
            <div class="header-logo">
              <a href="index.html"><img src="@/assets/img/dark-logo.svg" alt="Ebukz" class="logo"></a>
            </div>
          </div>
          <div class="col-auto">
            <div class="header-inner">
              <form class="header-search">
                <button class="searchBoxTggler" aria-label="search-button">
                  <i class="fa-solid fa-magnifying-glass"></i>
                </button>
                <div class="d-flex align-items-center">
                  <div class="dropdown">
                    <div class="dropdown-toggle" id="dropdownMenuButton1" data-bs-toggle="dropdown" role="button"
                      aria-expanded="false">
                      Categories
                    </div>
                    <ul class="dropdown-menu" aria-labelledby="dropdownMenuButton1">
                      <li><a class="dropdown-item" href="#">Action</a></li>
                      <li><a class="dropdown-item" href="#">Another action</a></li>
                      <li><a class="dropdown-item" href="#">Something else here</a></li>
                    </ul>
                  </div>
                  <input type="text" placeholder="Search yourProduct’s.....">
                </div>
              </form>
              <div class="header-buttons">
                <a href="wishlist.html" class="vs-icon wishlist"><i class="fal fa-heart"></i></a>
                <div class="header-info">
                  <div class="header-info_icon">
                    <i class="fas fa-phone"></i>
                  </div>
                  <div class="media-body">
                    <span class="header-info_label">Call Us 24/7</span>
                    <div class="header-info_link"><a href="tel:+1234567890">(00) 3349 0491 887</a></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="sticky-wrapper header-bottom">
      <div class="sticky-active">
        <div class="container">
          <div class="menu-top">
            <div class="row justify-content-between align-items-center gx-sm-0">
              <div class="col-xl-auto">
                <div class="menu-inner">
                  <div class="header-category">
                    <button class="category-toggler"><i class="fa-solid fa-bars-sort"></i>Categories</button>
                    <div class="vs-box-nav">
                      <ul>
                        <li><a href="shop.html"><img src="@/assets/img/icons/categori-i-1.svg" alt="icon">Romance</a>
                        </li>
                        <li><a href="shop.html"><img src="@/assets/img/icons/categori-i-2.svg" alt="icon">Thriller</a>
                        </li>
                        <li><a href="shop.html"><img src="@/assets/img/icons/categori-i-3.svg" alt="icon">Fantasy</a>
                        </li>
                        <li><a href="shop.html"><img src="@/assets/img/icons/categori-i-4.svg" alt="icon">Since
                            Fiction</a></li>
                        <li><a href="shop.html"><img src="@/assets/img/icons/categori-i-5.svg" alt="icon">Since</a></li>
                        <li><a href="shop.html"><img src="@/assets/img/icons/categori-i-6.svg" alt="icon">Adventure</a>
                        </li>
                        <li><a href="shop.html"><img src="@/assets/img/icons/categori-i-7.svg" alt="icon">Kids</a></li>
                        <li><a href="shop.html"><img src="@/assets/img/icons/categori-i-8.svg" alt="icon">cartoon &
                            Story</a></li>
                      </ul>
                    </div>
                  </div>
                  <div class="header-logo">
                    <a href="index.html"><img src="@/assets/img/dark-logo.svg" alt="Ebukz" class="logo"></a>
                  </div>
                  <div class="menu-area">
                    <nav class="main-menu menu-style1 d-none d-lg-block">
                      <ul>
                        <li class="menu-item-has-children">
                          <a href="index.html">Home</a>
                          <ul class="sub-menu">
                            <li><a href="index.html">Home 1</a></li>
                            <li><a href="index-2.html">Home 2</a></li>
                            <li><a href="index-3.html">Home 3</a></li>
                          </ul>
                        </li>
                        <li class="menu-item-has-children">
                          <a href="shop.html">Shop</a>
                          <ul class="sub-menu">
                            <li><a href="shop.html">Shop</a></li>
                            <li><a href="shop-sidebar.html">Shop Sidebar</a></li>
                            <li><a href="shop-details.html">Shop Details</a></li>
                          </ul>
                        </li>
                        <li class="menu-item-has-children">
                          <a href="vendor.html">Vendor</a>
                          <ul class="sub-menu">
                            <li><a href="vendor.html">Vendor</a></li>
                            <li><a href="vendor-details.html">Vendor Details</a></li>
                          </ul>
                        </li>
                        <li class="menu-item-has-children mega-menu-wrap">
                          <a href="#">Pages</a>
                          <ul class="mega-menu">
                            <li><a href="shop.html">Page List 1</a>
                              <ul>
                                <li><a href="index.html">Home 1</a></li>
                                <li><a href="index-2.html">Home 2</a></li>
                                <li><a href="index-3.html">Home 3</a></li>
                                <li><a href="about.html">About</a></li>
                                <li><a href="contact.html">Contact</a></li>
                              </ul>
                            </li>
                            <li><a href="#">Page List 2</a>
                              <ul>
                                <li><a href="blog.html">Blog</a></li>
                                <li><a href="blog-sidebar.html">Blog Sidebar</a></li>
                                <li><a href="blog-sidebar-2.html">Blog Sidebar 2</a></li>
                                <li><a href="Blog-Standard.html">Blog Standard</a></li>
                                <li><a href="blog-details.html">Blog Details</a></li>
                              </ul>
                            </li>
                            <li><a href="#">Page List 3</a>
                              <ul>
                                <li><a href="cart.html">Cart</a></li>
                                <li><a href="shop.html">Shop</a></li>
                                <li><a href="shop-sidebar.html">Shop Sidebar</a></li>
                                <li><a href="shop-details.html">Shop Details</a></li>
                                <li><a href="404.html">Error Page</a></li>
                              </ul>
                            </li>
                            <li><a href="#">Page List 4</a>
                              <ul>
                                <li><a href="wishlist.html">wishlist</a></li>
                                <li><a href="checkout.html">checkout</a></li>
                                <li><a href="author.html">All Authors</a></li>
                                <li><a href="author-details.html">Author Details</a></li>
                                <li><a href="vendor.html">Vendor</a></li>
                                <li><a href="vendor-details.html">Vendor Details</a></li>
                              </ul>
                            </li>
                          </ul>
                        </li>
                        <li class="menu-item-has-children">
                          <a href="blog.html">Blog</a>
                          <ul class="sub-menu">
                            <li><a href="blog.html">Blog</a></li>
                            <li><a href="blog-sidebar.html">Blog Sidebar</a></li>
                            <li><a href="blog-sidebar-2.html">Blog Sidebar 2</a></li>
                            <li><a href="Blog-Standard.html">Blog Standard</a></li>
                            <li><a href="blog-details.html">Blog Details</a></li>
                          </ul>
                        </li>
                        <li>
                          <a href="contact.html">Contact</a>
                        </li>
                      </ul>
                    </nav>
                    <button class="vs-menu-toggle d-inline-block d-lg-none"><i class="fal fa-bars"></i></button>
                  </div>
                </div>
              </div>
              <div class="col-auto d-xl-block d-none">
                <div class="header-cart">
                  <a href="cart.html" class="vs-icon has-badge"><i class="fa-solid fa-basket-shopping"></i><span
                      class="badge">0</span></a>
                  <div class="woocommerce widget_shopping_cart">
                    <div class="widget_shopping_cart_content">
                      <ul class="cart_list">
                        <li class="mini_cart_item">
                          <a href="#" class="remove"><i class="far fa-times"></i></a>
                          <a href="shop-details.html" class="img"><img src="@/assets/img/cart/cat-img-1.jpg"
                              alt="Cart Image"></a>
                          <a href="shop-details.html" class="product-title">Smart Watch</a>
                          <span class="amount">$99.00</span>
                          <div class="quantity">
                            <button class="quantity-minus qut-btn"><i class="far fa-minus"></i></button>
                            <input type="number" class="qty-input" value="1" min="1" max="99">
                            <button class="quantity-plus qut-btn"><i class="far fa-plus"></i></button>
                          </div>
                          <div class="subtotal">
                            <span>Subtotal:</span>
                            <span class="amount">$99.00</span>
                          </div>
                        </li>
                        <li class="mini_cart_item">
                          <a href="#" class="remove"><i class="far fa-times"></i></a>
                          <a href="shop-details.html" class="img"><img src="@/assets/img/cart/cat-img-2.jpg"
                              alt="Cart Image"></a>
                          <a href="shop-details.html" class="product-title">Boss Chair</a>
                          <span class="amount">$80.00</span>
                          <div class="quantity">
                            <button class="quantity-minus qut-btn"><i class="far fa-minus"></i></button>
                            <input type="number" class="qty-input" value="2" min="1" max="99">
                            <button class="quantity-plus qut-btn"><i class="far fa-plus"></i></button>
                          </div>
                          <div class="subtotal">
                            <span>Subtotal:</span>
                            <span class="amount">$160.00</span>
                          </div>
                        </li>
                      </ul>
                      <p class="total">
                        <strong>Subtotal:</strong>
                        <span class="amount">$259.00</span>
                      </p>
                      <p class="buttons">
                        <a href="cart.html" class="vs-btn">View cart</a>
                        <a href="checkout.html" class="vs-btn checkout">Checkout</a>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>