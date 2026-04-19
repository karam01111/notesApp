import React from 'react'
import toast from 'react-hot-toast';
import { useEffect } from 'react';
import { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import api from '../utils/axios';
import { ArrowLeftIcon, LoaderIcon, Trash2Icon } from 'lucide-react';
import { Link } from 'react-router';

const NoteDetailsPage = () => {
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    const fetchNote = async () => {
      try {
        setLoading(true);
        const response = await api.get(`/notes/${id}`);
        setNote(response.data);
      } catch (error) {
        console.log(error);
        toast.error("Failed to fetch note. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchNote();
  }, [id]);
  const handleDelete = async (e) => {
    e.preventDefault();

    if (!window.confirm("Are you sure you want to delete this note?")) return;

    try {
      setDeleting(true);
      await api.delete(`/notes/${id}`);
      toast.success("Note deleted successfully");
      navigate("/");
    } catch (error) {
      console.log(error);
      toast.error("Failed to delete note.");
    } finally {
      setDeleting(false);
    }
  };
const handleSave = async () => {    try {
    if (!note.title.trim() || !note.content.trim()) {
      toast.error("Title and content cannot be empty.");
      return;
    }
      setSaving(true);
      await api.put(`/notes/${id}`, note);
      toast.success("Note updated successfully");
      navigate("/");
    } catch (error) {
      console.log(error);
      toast.error("Failed to save note.");
    } finally {
      setSaving(false);
    }
  };


  if (loading) {
    return (
      <div className='min-h-screen bg-base-200 flex items-center justify-center'><LoaderIcon className='animate-spin size-10' /></div>
    )
  }

  return (
    <div className='min-h-screen bg-base-200'>
      <div className='container mx-auto px-4 py-8'>
        <div className="max-w-2xl mx-auto">
          <div className='flex items-center justify-between mb-6'>
            <Link to="/" className='btn btn-ghost'><ArrowLeftIcon className='h-5 w-5' /></Link>
            <button
              onClick={handleDelete}
              disabled={deleting}
              className='btn btn-error btn-outline bg-error rounded-3xl px-4'
            >
              {deleting ? <LoaderIcon className='animate-spin h-5 w-5' /> : <Trash2Icon className='h-5 w-5' />}
              Delete Note
            </button>
          </div>
          <div className='card bg-base-100'>
            <div className='card-body'>
              <div className="form-control mb-4">
                <label className="label">
                  <span className="label-text">Title</span>
                </label>
                <input
                  type="text"
                  placeholder='Note title'
                  className='input input-bordered'
                  value={note.title}
                  onChange={(e) => setNote({ ...note, title: e.target.value })}
                />
              </div>
              <div className="form-control mb-4">
                <label className="label">
                  <span className="label-text">Content</span>
                </label>
                <textarea
                  placeholder='Note content'
                  className='textarea textarea-bordered'
                  value={note.content}
                  onChange={(e) => setNote({ ...note, content: e.target.value })}
                />
              </div>
              <div className="card-action justify-end">
                <button className='btn btn-primary' disabled={saving} onClick={handleSave}>
                  {saving ? <LoaderIcon className='animate-spin h-5 w-5' /> : "Save Changes"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NoteDetailsPage
