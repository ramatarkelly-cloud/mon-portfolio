"use client";

import { useState } from "react";

export function BoutonSuppressionProjet({
  id,
  action,
}: {
  id: number;
  action: (formData: FormData) => void;
}) {
  const [confirmation, setConfirmation] = useState(false);

  return (
    <div>
      {!confirmation ? (
        <button
          type="button"
          onClick={() => setConfirmation(true)}
          className="text-sm font-medium text-red-600 underline"
        >
          Supprimer
        </button>
      ) : (
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-sm text-red-600">
            Confirmer la suppression ?
          </span>

          <form action={action}>
            <input type="hidden" name="id" value={id} />
            <button
              type="submit"
              className="text-sm font-semibold text-red-600 underline"
            >
              Oui, supprimer
            </button>
          </form>

          <button
            type="button"
            onClick={() => setConfirmation(false)}
            className="text-sm text-gray-600 underline"
          >
            Annuler
          </button>
        </div>
      )}
    </div>
  );
}