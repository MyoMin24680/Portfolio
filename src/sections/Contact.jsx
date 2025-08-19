import we from "../assets/image/wechat.png";
import linkedin from "../assets/image/linkedin.png";
import behance from "../assets/image/behance.png";
import git from "../assets/image/git.png";
import desktopLogo from "../assets/image/desktop logi.png";

import "./contact.css";
const Contact = () => {
  return (
    <div>
      <h1 className="contactHeader">Contact</h1>
      <hr />

      <div className="contact">
        <div className="contactItem">
          <div className="logoGroup">
            <img src={desktopLogo} alt="logo" className="logo" />
            <br />
            <div className="footer-icon">

            <img src={we} alt="" />
            <img src={linkedin} alt="" />
            <img src={behance} alt="" />
            <img src={git} alt="" />
            </div>
          </div>

          <div className="form">
            <form action="">
              <h2 className="formHeder">let's work together!</h2>

              {/* <label htmlFor="name">Name</label> */}
              <input type="text" placeholder="NAME" />

              <br />
              {/* <label htmlFor="email">email</label> */}
              <input type="email" require placeholder="EMAIL" />

              <br />

              {/* <label htmlFor='number'>Phone number</label> */}
              <input type="text" placeholder="PHONE NUMBER" />
              <br />
              <textarea
                name="message"
                id=""
                rows={10}
                cols={40}
                placeholder="MESSAGE"
              ></textarea>
              <br />
              <button type="submit">send</button>
            </form>
          </div>
        </div>

        <div className="footer">
        
            
          <h2>@2025Myomin</h2>
       
         <i class="fas fa-arrow-up"></i>
         
        
        </div>
      </div>
    </div>
  );
};

export default Contact;
