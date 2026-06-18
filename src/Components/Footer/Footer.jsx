import "./Footer.css"
import { FaHome, FaPhone, FaMailBulk, FaWhatsapp } from "react-icons/fa"


export default function Footer() {
    return (
        <div className="footer">
            <div className="content-footer">
                <div className="left">
                    <div className="location">
                        <FaHome size={20} style={{color: "#fff", marginRight: "2rem"}}/>
                        <div>
                            <p>Mexico</p>
                            <p>Edo. Mex</p>
                        </div>
                    </div>
                    <div className="phone">
                        <FaPhone size={20} style={{color: "#fff" }} /> <div><h4>56 3270 8191</h4></div>
                    </div>
                    <div className="whatsapp">
                        <h4><FaWhatsapp size={20} style={{color: "#fff" }} />56 4835 9640</h4>
                    </div>
                    <div className="mail">
                        <h4><FaMailBulk size={20} style={{color: "#fff" }} />martinezfloresarmando@gmail.com</h4>
                    </div>
                </div>
                <div className="right">
                    <h4>About this project</h4>
                    <p>This project built with React</p>
                </div>
            </div>
        </div>
    )
}