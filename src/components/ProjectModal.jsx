import { useState, useEffect } from "react";

export default function ProjectModal({ isOpen, onClose, onCreate }) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const maxDescriptionLength = 300;

  useEffect(() => {
    if (isOpen) {
      setName("");
      setDescription("");
    }
  }, [isOpen]);

  // Close modal on ESC
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim()) {
      onCreate({ name, description });
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-surface-default rounded-medium shadow-lg p-6 w-full max-w-md animate-fade-in-down">
        {/* Header */}
        <h2 className="text-h2 font-semiBold text-text-primary mb-4">
          Create New Project
        </h2>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Project Name */}
          <div>
            <label className="block text-body font-medium text-text-secondary mb-1">
              Project Name
            </label>
            <input
              type="text"
              className="w-full rounded-small border border-gray-300 px-3 py-2 text-text-primary focus:outline-none focus:ring-2 focus:ring-interactive-primary"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter project name"
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-body font-medium text-text-secondary mb-1">
              Description
            </label>
            <textarea
              className="w-full rounded-small border border-gray-300 px-3 py-2 text-text-primary focus:outline-none focus:ring-2 focus:ring-interactive-primary resize-none"
              rows="4"
              value={description}
              onChange={(e) =>
                setDescription(e.target.value.slice(0, maxDescriptionLength))
              }
              placeholder="Enter a short description"
            />
            <div className="text-right text-xs text-text-secondary mt-1">
              {description.length}/{maxDescriptionLength}
            </div>
          </div>

          {/* Buttons */}
          <div className="flex justify-end space-x-2 pt-2">
            <button
              type="button"
              className="px-4 py-2 rounded-small bg-gray-200 text-text-primary hover:bg-gray-300 transition"
              onClick={onClose}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!name.trim()}
              className={`px-4 py-2 rounded-small transition ${
                name.trim()
                  ? "bg-interactive-primary text-text-onInteractive hover:bg-interactive-primaryHover"
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"
              }`}
            >
              Create
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
