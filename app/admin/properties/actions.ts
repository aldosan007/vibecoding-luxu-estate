"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

function generateSlug(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

export async function uploadPropertyImages(formData: FormData) {
  const supabase = await createClient();
  const files = formData.getAll("files") as File[];
  const uploadedUrls: string[] = [];

  for (const file of files) {
    // Only upload if it's an actual file (not empty)
    if (file.size > 0 && file.name) {
      const fileExt = file.name.split(".").pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
      const filePath = `${fileName}`;

      const { data, error } = await supabase.storage
        .from("property-images")
        .upload(filePath, file);

      if (error) {
        console.error("Error uploading image:", error);
        throw new Error(`Failed to upload ${file.name}`);
      }

      const { data: { publicUrl } } = supabase.storage
        .from("property-images")
        .getPublicUrl(filePath);

      uploadedUrls.push(publicUrl);
    }
  }

  return uploadedUrls;
}

export async function createProperty(data: any) {
  const supabase = await createClient();
  const title = data.title as string;
  let slug = generateSlug(title);

  // Check if slug exists
  const { data: existing } = await supabase
    .from("properties")
    .select("slug")
    .eq("slug", slug)
    .single();

  if (existing) {
    slug = `${slug}-${Date.now()}`;
  }

  const payload = {
    ...data,
    slug,
    is_active: true,
  };

  const { data: newProperty, error } = await supabase
    .from("properties")
    .insert([payload])
    .select()
    .single();

  if (error) {
    console.error("Error creating property:", error);
    throw new Error(error.message);
  }

  revalidatePath("/admin");
  revalidatePath("/");
}

export async function updateProperty(id: string, data: any) {
  const supabase = await createClient();
  
  // If title changed, update slug
  let slug = data.slug;
  if (data.title) {
    slug = generateSlug(data.title);
    const { data: existing } = await supabase
      .from("properties")
      .select("id")
      .eq("slug", slug)
      .neq("id", id)
      .single();

    if (existing) {
      slug = `${slug}-${Date.now()}`;
    }
  }

  const payload = {
    ...data,
    ...(slug && { slug }),
  };

  const { error } = await supabase
    .from("properties")
    .update(payload)
    .eq("id", id);

  if (error) {
    console.error("Error updating property:", error);
    throw new Error(error.message);
  }

  revalidatePath("/admin");
  revalidatePath(`/properties/${slug}`);
  revalidatePath("/");
}

export async function togglePropertyStatus(id: string, isActive: boolean) {
  const supabase = await createClient();

  const { error } = await supabase
    .from("properties")
    .update({ is_active: isActive })
    .eq("id", id);

  if (error) {
    console.error("Error toggling property status:", error);
    throw new Error(error.message);
  }

  revalidatePath("/admin");
  revalidatePath("/");
}
