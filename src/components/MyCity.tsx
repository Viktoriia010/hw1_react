import img1 from "../assets/IMG_8937.jpg";
import img2 from "../assets/IMG_8902.jpg";

function MyCity() {
    return (<div>
        <h1>Ужгород</h1>
        <p>Країна: Україна</p>
        <p>Рік заснування: 893 р.</p>
        <img src={img1} alt={"Пам'ятка"} width="600"/>
        <img src={img2} alt={"Пам'ятка"} width="600"/>
    </div>)
}
export default MyCity;