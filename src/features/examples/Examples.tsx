import { Trash2 } from "lucide-react";
import { type FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import {
  useAddExample,
  useDeleteExample,
  useExamples,
} from "@/features/examples/queries";

const ExampleList = () => {
  const examples = useExamples();
  const deleteExample = useDeleteExample();

  if (examples.isPending) {
    return <Spinner />;
  }
  if (examples.isError) {
    return (
      <p role="alert" className="text-sm text-muted-foreground">
        Couldn't load the list. Is the API running?
      </p>
    );
  }
  if (examples.data.length === 0) {
    return <p className="text-sm text-muted-foreground">Nothing here yet.</p>;
  }
  return (
    <ul className="divide-y">
      {examples.data.map(({ id, label }) => (
        <li key={id} className="flex items-center justify-between gap-2 py-1">
          <span className="min-w-0 truncate text-sm">{label}</span>
          <Button
            size="icon-sm"
            variant="ghost"
            aria-label={`Delete ${label}`}
            disabled={deleteExample.isPending}
            onClick={() => deleteExample.mutate(id)}
          >
            <Trash2 />
          </Button>
        </li>
      ))}
    </ul>
  );
};

export const Examples = () => {
  const [label, setLabel] = useState("");
  const addExample = useAddExample();

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (label.trim()) {
      addExample.mutate(label.trim(), { onSuccess: () => setLabel("") });
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Example feature</CardTitle>
        <CardDescription>
          One path from the database to the page. Copy it, then delete it.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <form onSubmit={handleSubmit} className="flex gap-2">
          <Input
            aria-label="New example"
            placeholder="Add an example"
            maxLength={100}
            value={label}
            onChange={(event) => setLabel(event.target.value)}
          />
          <Button type="submit" disabled={addExample.isPending}>
            Add
          </Button>
        </form>
        <ExampleList />
      </CardContent>
    </Card>
  );
};
