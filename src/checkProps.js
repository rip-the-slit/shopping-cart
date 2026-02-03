import z from "zod";

export default function checkProps(schema, props) {
  const result = schema.safeParse(props);

  if (!result.success) {
    console.error("Invalid Props:", z.treeifyError(result.error));
  }
}
