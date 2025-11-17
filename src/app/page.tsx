import Image from "next/image";
import ItemForm from "@/components/features/items/form";
import ItemView from "@/components/features/items/view";
import CategoriesForm from "@/components/features/categories/form";

export default function Home() {

  
  return (
    <main>
      <ItemForm/>
      <CategoriesForm/>
      <ItemView/>
    </main>
  );
}
