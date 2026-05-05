import Categories from '../components/Categories';
import Nav from '../components/Nav';
import Search from '../components/Search';
import CardList from '../components/CardList'
import LinksHome from '../components/LinksHome';
import Footer from '../components/Footer'
const Home = () => {
    return (
        <div>
            <Nav/>
            <Search/>
            <Categories/>
            <CardList/>
            <LinksHome/>
            <Footer/>
        </div>
    );
};

export default Home;