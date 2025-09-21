console.log('Hello world')

function PrayerApp() {
  const [active, setActive] = React.useState("Welcome to Prayer App");
  console.log(WPAppData)

  return (
     <div className="container inner">
      <div className="tabs services tab-container">
        <div className="panel-container">
          <div className="tab-block" id="tab-1">
            <h2 className="slab"><span className="colored">Creativity</span> is important for us</h2>
            <p className="lead">Donec ullamcorper nulla non metus auctor fringilla. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Donec ullamcorper nulla non metus auctor fringilla. Curabitur blandit tempus porttitor.</p>
          </div>
          
          <div className="tab-block" id="tab-2">
            <h2 className="slab">We bring <span className="colored">rapid solutions</span></h2>
            <p className="lead">Nullam id dolor id nibh ultricies vehicula ut id elit. Maecenas sed diam eget risus varius blandit sit amet non magna. Duis mollis, est non commodo luctus, nisi erat porttitor ligula, eget lacinia odio sem nec elit.</p>
          </div>
          
          <div className="tab-block" id="tab-3">
            <h2 className="slab"><span className="colored">Magic touch</span> is the key</h2>
            <p className="lead">Cras mattis consectetur purus sit amet fermentum. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Donec sed odio dui. Morbi leo risus, porta ac consectetur ac.</p>
          </div>
          
          <div className="tab-block" id="tab-4">
            <h2 className="slab">Our designs won <span className="colored">many awards</span></h2>
            <p className="lead">Nullam id dolor id nibh ultricies vehicula ut id elit. Fusce dapibus, tellus ac cursus commodo, tortor mauris condimentum nibh, ut fermentum massa justo sit amet risus. Vestibulum id ligula porta felis euismod.</p>
          </div>
           
        </div>
        <ul className="etabs row">
          <li className="tab col-sm-3"><a href="#tab-1">
            <div className="pin"></div>
            <div className="root"></div>
            <div className="icon"><i className="icon-picons-bulb icn"></i></div>
            <h4>Creative Ideas</h4>
            </a></li>
          <li className="tab col-sm-3"><a href="#tab-2">
            <div className="pin"></div>
            <div className="root"></div>
            <div className="icon"><i className="icon-picons-rocket icn"></i></div>
            <h4>Rapid Solutions</h4>
            </a></li>
          <li className="tab col-sm-3"><a href="#tab-3">
            <div className="pin"></div>
            <div className="root"></div>
            <div className="icon"><i className="icon-picons-lab icn"></i></div>
            <h4>Magic Touch</h4>
            </a></li>
          <li className="tab col-sm-3"><a href="#tab-4">
            <div className="pin"></div>
            <div className="root"></div>
            <div className="icon"><i className="icon-picons-award icn"></i></div>
            <h4>Award Winning</h4>
            </a></li>
        </ul>
      </div>
      
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("prayer-app-root"));
root.render(<PrayerApp />);
