import React from 'react';
import './App.css';

class App extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      person: {
        fullName: "John Doe",
        bio: "Passionate software developer with a love for building clean, user-friendly web applications.",
        imgSrc: "https://randomuser.me/api/portraits/men/32.jpg",
        profession: "Frontend Developer"
      },
      show: false,
      elapsedTime: 0
    };
  }

  componentDidMount() {
    // Enregistre l'heure de montage du composant
    this.mountTime = Date.now();

    // Met à jour le temps écoulé chaque seconde
    this.interval = setInterval(() => {
      this.setState({
        elapsedTime: Math.floor((Date.now() - this.mountTime) / 1000)
      });
    }, 1000);
  }

  componentWillUnmount() {
    // Nettoie l'intervalle pour éviter les fuites mémoire
    clearInterval(this.interval);
  }

  toggleShow = () => {
    this.setState((prevState) => ({
      show: !prevState.show
    }));
  };

  render() {
    const { person, show, elapsedTime } = this.state;

    return (
      <div className="App" style={styles.container}>
        <h1>Class-Based Component Checkpoint</h1>

        <p style={styles.timer}>
          ⏱ Time since component mounted: <strong>{elapsedTime}s</strong>
        </p>

        <button onClick={this.toggleShow} style={styles.button}>
          {show ? "Hide Profile" : "Show Profile"}
        </button>

        {show && (
          <div style={styles.card}>
            <img
              src={person.imgSrc}
              alt={person.fullName}
              style={styles.image}
            />
            <h2>{person.fullName}</h2>
            <h4 style={{ color: "#555" }}>{person.profession}</h4>
            <p>{person.bio}</p>
          </div>
        )}
      </div>
    );
  }
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "50px",
    fontFamily: "Arial, sans-serif"
  },
  timer: {
    fontSize: "18px",
    marginBottom: "20px"
  },
  button: {
    padding: "10px 20px",
    fontSize: "16px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#2a5298",
    color: "white",
    cursor: "pointer",
    marginBottom: "30px"
  },
  card: {
    display: "inline-block",
    padding: "20px",
    borderRadius: "15px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
    width: "300px"
  },
  image: {
    width: "150px",
    height: "150px",
    borderRadius: "50%",
    objectFit: "cover",
    marginBottom: "15px"
  }
};

export default App;