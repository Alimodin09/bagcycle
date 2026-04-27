import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../../components/Common/Navbar';
import Footer from '../../components/Common/Footer';
import { useAuth } from '../../hooks/useAuth';
import { getAddresses } from '../../services/addressService';

export default function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [addresses, setAddresses] = useState([]);
  const [addressesLoading, setAddressesLoading] = useState(true);
  const [addressesError, setAddressesError] = useState('');

  useEffect(() => {
    async function loadAddresses() {
      setAddressesLoading(true);
      setAddressesError('');

      try {
        const response = await getAddresses();
        const list = response?.data || response || [];
        setAddresses(Array.isArray(list) ? list : []);
      } catch (error) {
        setAddressesError(error?.response?.data?.message || 'Unable to load saved addresses.');
      } finally {
        setAddressesLoading(false);
      }
    }

    loadAddresses();
  }, []);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const fullName = user?.name || 'Customer';
  const email = user?.email || 'Not available';
  const phone = user?.phone || user?.contact_number || 'Not set';

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Navbar />

      <main className="flex-1 py-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <header>
            <h1 className="text-4xl font-bold text-gray-900">My Profile</h1>
            <p className="text-gray-600 mt-2">Manage your personal info, addresses, and account actions.</p>
          </header>

          <section className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-semibold text-gray-900">Personal Information</h2>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <p className="text-sm text-gray-500 mb-1">Full Name</p>
                <div className="w-full rounded-lg bg-gray-50 border border-gray-200 px-4 py-3 text-gray-900">
                  {fullName}
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Email</p>
                <div className="w-full rounded-lg bg-gray-50 border border-gray-200 px-4 py-3 text-gray-900">
                  {email}
                </div>
              </div>
              <div className="md:col-span-2">
                <p className="text-sm text-gray-500 mb-1">Contact Number</p>
                <div className="w-full rounded-lg bg-gray-50 border border-gray-200 px-4 py-3 text-gray-900">
                  {phone}
                </div>
              </div>
            </div>
          </section>

          <section className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-semibold text-gray-900">Saved Addresses</h2>
              <button
                type="button"
                className="text-amber-900 font-medium hover:text-amber-800 transition"
              >
                Add New
              </button>
            </div>

            {addressesLoading && <p className="text-gray-600">Loading addresses...</p>}
            {addressesError && <p className="text-red-600">{addressesError}</p>}

            {!addressesLoading && !addressesError && addresses.length === 0 && (
              <div className="rounded-lg border border-dashed border-gray-300 p-4 text-gray-600">
                No saved addresses yet.
              </div>
            )}

            {!addressesLoading && !addressesError && addresses.length > 0 && (
              <div className="space-y-3">
                {addresses.map((address, index) => (
                  <div
                    key={address.address_id || index}
                    className="rounded-xl border border-gray-200 p-4 flex items-start justify-between gap-4"
                  >
                    <div>
                      <p className="font-semibold text-gray-900">
                        {address.label || address.address_label || `Address ${index + 1}`}
                      </p>
                      <p className="text-gray-600 mt-1">
                        {[address.street_address, address.barangay, address.city, address.province]
                          .filter(Boolean)
                          .join(', ') || 'Address details unavailable'}
                      </p>
                    </div>
                    <button
                      type="button"
                      className="text-amber-900 font-medium hover:text-amber-800 transition"
                    >
                      Edit
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="grid gap-4 md:grid-cols-2">
            <Link
              to="/orders"
              className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition flex items-center justify-between"
            >
              <div>
                <h3 className="text-xl font-semibold text-gray-900">My Orders</h3>
                <p className="text-gray-600 mt-1">Track, view, and manage your purchases.</p>
              </div>
              <span className="text-2xl text-amber-900">{'>'}</span>
            </Link>

            <button
              onClick={handleLogout}
              className="bg-white border border-red-200 text-red-600 rounded-2xl p-6 shadow-sm hover:bg-red-50 transition text-left"
            >
              <h3 className="text-xl font-semibold">Logout</h3>
              <p className="mt-1 text-red-500">Sign out from your BagCycle account.</p>
            </button>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
