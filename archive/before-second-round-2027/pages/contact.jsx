import ContactDetails from '../components/contact/ContactDetails';
import PagesMetaHead from '../components/PagesMetaHead';

function contact() {
	return (
		<div className="contact-page">
			<PagesMetaHead title="Contact" />

			<div>
				<ContactDetails />
			</div>
		</div>
	);
}

export default contact;