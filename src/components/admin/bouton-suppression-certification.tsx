"use client";

export function BoutonSuppressionCertification({
  id,
  action,
}: {
  id: string;
  action: (formData: FormData) => void | Promise<void>;
}) {
  return (
    <form
      action={action}
      onSubmit={(event) => {
        const confirmation = window.confirm(
          "Veux-tu vraiment supprimer cette certification ? Cette action est irréversible."
        );

        if (!confirmation) {
          event.preventDefault();
        }
      }}
    >
      <input type="hidden" name="id" value={id} />

      <button
        type="submit"
        className="text-sm font-medium text-red-600 underline"
      >
        Supprimer
      </button>
    </form>
  );
}