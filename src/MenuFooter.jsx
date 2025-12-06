import React from 'react'


function MenuFooter() {



  return (
    <footer className="dns-footer">
      <div className="dns-footer-container">

        <div className="dns-footer-box  box-1">
          <h3>CONNECT WITH US</h3>
          <p>📞 +91 12312312393</p>
          <p>✉ info@deepnetsoft.com</p>
        </div>

     
        <div className="dns-footer-box logo-box">
          <div className="dns-logo">DEEP NET SOFT</div>
          <div className="dns-socials">
            <i className="fa-brands fa-facebook"></i>
            <i className="fa-brands fa-twitter"></i>
            <i className="fa-brands fa-instagram"></i>
          </div>
        </div>

        <div className="dns-footer-box">
          <h3>FIND US</h3>
          <p>📍 First Floor, Geo Infopark,<br/> Infopark EXP, Kakkanad</p>
        </div>

      </div>

      <div className="dns-bottom">
        <p>© 2023 Deepnetsoft Solutions. All Rights Reserved.</p>
        <div className="dns-links">
          <a href="#">Terms & Conditions</a>
          <a href="#">Privacy Policy</a>
        </div>
      </div>
    </footer>
  );
};




export default MenuFooter