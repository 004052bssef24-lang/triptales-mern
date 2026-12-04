import { useState } from 'react';
import useFetch from '../hooks/useFetch';
import { getDestinations, getCategories, createDestination, updateDestination, deleteDestination, getErrorMessage } from '../services/api';
import DestinationForm from '../components/DestinationForm';
import CategoryManager from '../components/CategoryManager';
import ConfirmDialog from '../components/ConfirmDialog';
import Loader from '../components/Loader';
import Alert from '../components/Alert';
import EmptyState from '../components/EmptyState';
import { formatPKR } from '../constants';

export default function AdminDashboard() {
  const [tab, setTab] = useState('destinations');
  const [editing, setEditing] = useState(null); // destination, or {} for a new one
  const [toDelete, setToDelete] = useState(null);
  const [notice, setNotice] = useState(null);
  const dest = useFetch(() => getDestinations(), []);
  const cats = useFetch(() => getCategories(), []);

  const handleSave = async (data) => {
    try {
      if (editing._id) await updateDestination(editing._id, data);
      else await createDestination(data);
    } catch (err) {
      throw new Error(getErrorMessage(err));
    }
    setNotice({ type: 'success', text: editing._id ? 'Destination updated' : 'Destination added' });
    setEditing(null);
    dest.reload();
  };

  const confirmDelete = async () => {
    try {
      await deleteDestination(toDelete._id);
      setNotice({ type: 'success', text: `${toDelete.name} deleted` });
      dest.reload();
    } catch (err) {
      setNotice({ type: 'error', text: getErrorMessage(err) });
    }
    setToDelete(null);
  };

  return (
    <div className="container section">
      <h1>Admin dashboard</h1>
      <div className="tabs" role="tablist">
        <button role="tab" aria-selected={tab === 'destinations'} className={tab === 'destinations' ? 'active' : ''} onClick={() => setTab('destinations')}>Destinations</button>
        <button role="tab" aria-selected={tab === 'categories'} className={tab === 'categories' ? 'active' : ''} onClick={() => setTab('categories')}>Categories</button>
      </div>
      <Alert type={notice?.type} message={notice?.text} onClose={() => setNotice(null)} />

      {tab === 'categories' ? (
        cats.loading ? <Loader /> : <CategoryManager categories={cats.data || []} onChanged={() => { cats.reload(); dest.reload(); }} />
      ) : editing ? (
        <DestinationForm initial={editing._id ? editing : null} categories={cats.data || []} onSubmit={handleSave} onCancel={() => setEditing(null)} />
      ) : (
        <>
          <div className="page-head">
            <h2>All destinations</h2>
            <button type="button" className="btn btn-primary" onClick={() => setEditing({})}>Add destination</button>
          </div>
          {dest.error && <Alert type="error" message={dest.error} />}
          {dest.loading ? (
            <Loader text="Loading destinations..." />
          ) : (dest.data || []).length === 0 ? (
            <EmptyState title="No destinations yet" text="Add the first destination for travellers to explore." />
          ) : (
            <ul className="list-rows">
              {dest.data.map((d) => (
                <li key={d._id}>
                  <div>
                    <strong>{d.name}</strong>
                    <div className="muted">{d.region}, {d.category?.name} · {formatPKR(d.estimatedCost)}/day</div>
                  </div>
                  <div className="row">
                    <button type="button" className="btn btn-light btn-sm" onClick={() => setEditing(d)}>Edit</button>
                    <button type="button" className="btn btn-danger btn-sm" onClick={() => setToDelete(d)}>Delete</button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
      <ConfirmDialog open={!!toDelete} message={`Delete ${toDelete?.name}? Trips that use it will lose their destination.`} onConfirm={confirmDelete} onCancel={() => setToDelete(null)} />
    </div>
  );
}
