import React from "react";
import Main from "../../common/Main";
import Header from "../../common/Header";
import styles from "./Home.module.scss";

function Home() {
    return (
        <div>
            <div className={styles.header}><Header /></div>
            <div className={styles.main}><Main /></div>  {/* Header sẽ luôn cố định ở trên */}
            {/* Main sẽ có khoảng cách đủ lớn để không bị Header che */}
        </div>
    );
}

export default Home;
