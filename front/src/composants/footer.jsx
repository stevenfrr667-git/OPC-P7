function Footers(props) {
    return ( 
       <footer className="footer">
        <div className="footer-logo">
          <img src="../images/footer-logo.png"></img>
        </div>
        <p className="footer-text">{props.text}</p>
      </footer>
     );
}

export default Footers;