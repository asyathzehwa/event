import React from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHome, faInfoCircle } from '@fortawesome/free-solid-svg-icons';
import Header from './components/header';
import EventDetails from './components/eventDetails';
import CallToAction from './components/callToAction';
import Footer from './components/footer';

function App({ user }) {
    const { t } = useTranslation();

    return (
        <div>
            <Header />        
            <nav>
                <ul>
                    <li>
                        <Link to="/"><FontAwesomeIcon icon={faHome} /> {t('home')}</Link>
                    </li>
                    <li>
                        <Link to="/about"><FontAwesomeIcon icon={faInfoCircle} /> {t('about')}</Link>
                    </li>
                </ul>
            </nav>
            <main>
                <h2>{t('welcome', { name: user.name })}</h2>
                <EventDetails />
                <CallToAction />
            </main>
            <Footer />
        </div>
    );
}

App.propTypes = {
    user: PropTypes.shape({
        name: PropTypes.string.isRequired,
    }).isRequired,
};

export default App;   