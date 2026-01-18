import React from 'react';
import Slide from "./Slide";
import Footer from "./Footer";
import ProductList from './product/ProductList'; // Import ProductList
import styles from './Main.module.scss';
import Sport from './sports/Sport';
import NewProductList from './product/NewProductList';
import Banner from './banner/Banner';
// Example products data
const products = [
    { id: 1, imageSrc: "https://contents.mediadecathlon.com/p2178226/sq/k$ff3608b0c6447fa90061a81e17d8942c/gi%C3%A0y-ch%E1%BA%A1y-b%E1%BB%99-kiprun-kd800-cho-nam-v%C3%A0ng-xanh-l%C3%A1-kiprun-8737700.jpg?f=480x480&format=auto", price: 100000, description: 'Product 1', rating: 4.5 },
    { id: 2, imageSrc: 'https://contents.mediadecathlon.com/p2549291/sq/k$1ceed985b45aed52bf28f22a47e7e738/gi%C3%A0y-ch%E1%BA%A1y-b%E1%BB%99-kiprun-kd900x-cho-nam-tr%E1%BA%AFng-kiprun-8666803.jpg?f=480x480&format=auto', price: 150000, description: 'Product 2', rating: 4.0 },
    { id: 3, imageSrc: 'https://contents.mediadecathlon.com/p1925800/sq/k$2dbdf48e348174a71c4a2955dcf06ed9/kiprun-ks-500-women-s-running-shoes-black-pink-kiprun-8604877.jpg?f=480x480&format=auto', price: 200000, description: 'Product 3', rating: 5.0 },
    { id: 4, imageSrc: 'https://contents.mediadecathlon.com/p2549200/sq/k$4909bee24b780d8ec258aa1c9e794f6b/g%C4%83ng-c%C3%A1nh-tay-ch%E1%BA%A1y-b%E1%BB%99-gi%E1%BB%AF-%E1%BA%A5m-kiprun-xanh-d%C6%B0%C6%A1ng-kiprun-8774072.jpg?f=480x480&format=auto', price: 250000, description: 'Product 4', rating: 4.2 },
    { id: 5, imageSrc: 'https://contents.mediadecathlon.com/p1286356/sq/k$8363a17fb2d8e74b0e0699b5ed4f4f34/t%C3%BAi-n%C6%B0%E1%BB%9Bc-ch%E1%BA%A1y-b%E1%BB%99-500ml-sa2020-xanh-d%C6%B0%C6%A1ng-kalenji-8605419.jpg?f=480x480&format=auto', price: 300000, description: 'Product 5', rating: 4.8 },
    { id: 6, imageSrc: 'https://contents.mediadecathlon.com/p2713505/sq/k$52559f7a50ab8921bbe8ae205e98744c/%C4%91ai-%C4%91eo-h%C3%B4ng-ch%E1%BA%A1y-b%E1%BB%99-c%C6%A1-b%E1%BA%A3n-%C4%91en-kiprun-8648869.jpg?f=480x480&format=auto', price: 300000, description: 'Product 6', rating: 4.8 },
    // Add more products here
    { id: 7, imageSrc: 'https://contents.mediadecathlon.com/p2713505/sq/k$52559f7a50ab8921bbe8ae205e98744c/%C4%91ai-%C4%91eo-h%C3%B4ng-ch%E1%BA%A1y-b%E1%BB%99-c%C6%A1-b%E1%BA%A3n-%C4%91en-kiprun-8648869.jpg?f=480x480&format=auto', price: 300000, description: 'Product 7', rating: 4.8 },
];
const products1 = [
    { id: 1, imageSrc: "https://contents.mediadecathlon.com/p2621204/sq/k$76ec8886cf1b03b217299a93d6f8aa5c/g%C4%83ng-tay-leo-n%C3%BAi-gi%E1%BB%AF-%E1%BA%A5m-l%C3%B3t-n%E1%BB%89-mt100-%C4%91en-forclaz-8655817.jpg?f=480x480&format=auto", price: 100000, description: 'Product 1', rating: 4.5 },
    { id: 2, imageSrc: 'https://contents.mediadecathlon.com/p2573103/sq/k$ada9288d07a53ad6914050cf6a87a2e9/g%C4%83ng-tay-l%C3%B3t-trekking-gi%E1%BB%AF-%E1%BA%A5m-mt500-%C4%91en-forclaz-8738802.jpg?f=480x480&format=auto', price: 150000, description: 'Product 2', rating: 4.0 },
    { id: 3, imageSrc: 'https://contents.mediadecathlon.com/p2573507/sq/k$d3c94e053b80f8704270e80ff0a22c35/g%C4%83ng-tay-trekking-ng%C6%B0%E1%BB%9Di-l%E1%BB%9Bn-c%E1%BA%A3m-%E1%BB%A9ng-%C4%91i%E1%BB%87n-tho%E1%BA%A1i-mt500-%C4%91%E1%BB%8F-forclaz-8749757.jpg?f=480x480&format=auto', price: 200000, description: 'Product 3', rating: 5.0 },
    { id: 4, imageSrc: 'https://contents.mediadecathlon.com/p2530247/sq/k$00804029a2f96c8f8a2b76fa12d0587e/g%C4%83ng-tay-gai-trekking-%E1%BA%A5m-%C3%A1p-trek-500-x%C3%A1m-forclaz-8775020.jpg?f=480x480&format=auto', price: 250000, description: 'Product 4', rating: 4.2 },
    { id: 5, imageSrc: 'https://contents.mediadecathlon.com/p2572825/sq/k$a44aceb67f69b4a02466ba5800f266e0/g%C4%83ng-tay-trekking-ng%C6%B0%E1%BB%9Di-l%E1%BB%9Bn-ch%E1%BB%91ng-gi%C3%B3-c%E1%BA%A3m-%E1%BB%A9ng-mt900-x%C3%A1m-forclaz-8655822.jpg?f=480x480&format=auto', price: 300000, description: 'Product 5', rating: 4.8 },
    { id: 6, imageSrc: 'https://contents.mediadecathlon.com/p2582570/sq/k$6488f439d9a41ac45e91a76a0e16c96c/g%C4%83ng-tay-trekking-gi%E1%BB%AF-%E1%BA%A5m-ch%E1%BB%91ng-gi%C3%B3-mt900-%C4%91en-forclaz-8738803.jpg?f=480x480&format=auto', price: 300000, description: 'Product 6', rating: 4.8 },
    // Add more products here
    { id: 7, imageSrc: 'https://contents.mediadecathlon.com/p2530247/sq/k$00804029a2f96c8f8a2b76fa12d0587e/g%C4%83ng-tay-gai-trekking-%E1%BA%A5m-%C3%A1p-trek-500-x%C3%A1m-forclaz-8775020.jpg?f=480x480&format=auto', price: 300000, description: 'Product 7', rating: 4.8 },
];
const sports = [
    { id: 1, imageSrc: 'https://contents.mediadecathlon.com/p2644705/k$d9235a014abf999c72134845293390b4/200x200/4253pt2732/5464xcr5464/chay-bo.webp', name: 'Chạy bộ' },
    { id: 2, imageSrc: 'https://contents.mediadecathlon.com/p2644877/k$13cfdaaf3808aa25969d288098430fb6/200x200/3330pt2730/5461xcr5461/leo-nui-trekking.webp', name: 'Leo núi' },
    { id: 3, imageSrc: 'https://contents.mediadecathlon.com/p2445038/k$ed724c701aa1ed6831fd964cc9d6f3ae/200x200/5297pt2732/5464xcr5464/san-pham-boi-loi.webp', name: 'Bơi lội' },
    { id: 4, imageSrc: 'https://contents.mediadecathlon.com/s1020213/k$4f33713239d27e68ccfd2bf11b42cba4/200x200/VAN%20RYSEL%20ROADR%20920%20PHOTO%20HD%20EUROP%C3%89ENNE-min.webp', name: 'Xe đạp' },
    { id: 5, imageSrc: 'https://contents.mediadecathlon.com/p2779225/k$8c83660078ae26c5fd78d10d67c62b50/200x200/2336pt3455/4672xcr4672/training.webp', name: 'Thể hình' },
    { id: 6, imageSrc: 'https://contents.mediadecathlon.com/p2723022/k$4bba5d49bf925d77425ac3eabf24844b/200x200/2336pt3764/4672xcr4672/the-thao-mua-dong.webp', name: 'Thể thao mùa đông' },

];

function Main() {
    return (
        <div>
            <div className={styles.main}>
                <div>
                    <Slide />
                </div>
                <div className={styles.content3}>
                    <div className={styles.content31}>
                        <h1>Sản phẩm mới</h1>
                    </div>
                    <div className={styles.content32}>
                        <NewProductList products={products} />
                    </div>
                </div>
                <div className={styles.content1}>
                    <div>
                        <h1>[Top] những sản phẩm bán chạy nhất</h1>
                    </div>
                    <div className={styles.content11}>
                        <div className={styles.content111}>
                            <a href="">
                                <img src="https://contents.mediadecathlon.com/s1154986/k$b029e092eb9e23b81010bf6cd715d3cb/running-sale-web-vi.webp" alt="" />
                            </a>
                        </div>
                        <div className={styles.content112}>
                            <ProductList products={products} /> {/* Pass products to ProductList */}
                        </div>
                    </div>
                </div>
                <div className={styles.content2}>
                    <div>
                        <h1>Môn thể thao phổ biến</h1>
                    </div>

                    <div className={styles.content21}>
                        {sports.map((sport) => (
                            <Sport key={sport.id} imageSrc={sport.imageSrc} name={sport.name} />
                        ))}
                    </div>

                </div>
                <div className={styles.content4}>
                    <div className={styles.content42}>
                        <Banner
                            imageSrc="https://bizweb.dktcdn.net/100/485/982/themes/918620/assets/banner_index.jpg?1729658810016"
                            altText="Banner Image"
                        />
                    </div>

                </div>
                <div className={styles.content3}>
                    <div className={styles.content31}>
                        <h1>Sản phẩm được mua nhiều nhất</h1>
                    </div>
                    <div className={styles.content32}>
                        <NewProductList products={products} />
                    </div>
                </div>
                <div className={styles.content1}>
                    <div>
                        <h1>[Top] những sản phẩm bán chạy nhất</h1>
                    </div>
                    <div className={styles.content11}>
                        <div className={styles.content111}>
                            <a href="">
                                <img src="https://contents.mediadecathlon.com/s1157529/k$be5abde348a2162d5581cc8e71c82549/gloves-side-web-vi-2.webp" alt="" />
                            </a>
                        </div>
                        <div className={styles.content112}>
                            <ProductList products={products1} /> {/* Pass products to ProductList */}
                        </div>
                    </div>
                </div>
                <div className={styles.content4}>
                    <div className={styles.content41}>
                        <h1>Khám phá những sản phẩm thân thiện với môi trường</h1>
                    </div>
                    <div className={styles.content42}>
                        <Banner
                            imageSrc="https://contents.mediadecathlon.com/s1109325/k$c0212ca84f673130b79e31e40340768e/1500x398/eco-design-hero-web-vi-homepage.webp"
                            altText="Banner Image"
                        />
                    </div>

                </div>
                <div>
                    <Footer />
                </div>
            </div>
        </div>
    );
}

export default Main;
