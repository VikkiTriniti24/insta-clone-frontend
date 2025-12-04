import React, { useState } from 'react';
import { Form, useNavigation } from 'react-router';
import { z } from 'zod';
import { createPostInputSchema } from '~/schemas/post.schema';

type FormErrors = z.ZodIssue[];

export function CreatePostForm() {
  const navigation = useNavigation();
  const isSubmitting = navigation.state === 'submitting';
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [caption, setCaption] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<FormErrors>([]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    } else {
      setImageFile(null);
      setPreviewUrl(null);
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrors([]);

    const validationResult = createPostInputSchema.safeParse({
      caption,
      image: imageFile || undefined,
    });

    if (!validationResult.success) {
      setErrors(validationResult.error.issues);
      return;
    }

    (event.target as HTMLFormElement).submit();
  };

  return (
    <div className="mx-auto max-w-md rounded-3xl border border-gray-100 bg-white/95 p-6 shadow-xl backdrop-blur">
      <h2 className="mb-6 text-center text-3xl font-semibold tracking-tight text-gray-900">
        Create New Post
      </h2>
      <Form
        method="post"
        encType="multipart/form-data"
        onSubmit={handleSubmit}
        className="space-y-5"
      >
        <div>
          <label
            htmlFor="image"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Upload Image
          </label>
          <input
            type="file"
            id="image"
            name="image"
            accept="image/*"
            onChange={handleImageChange}
            className="block w-full text-sm text-gray-500 file:mr-4 file:rounded-full file:border-0 file:bg-gradient-to-r file:from-pink-500 file:to-yellow-400 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:opacity-90"
          />
          {previewUrl && (
            <img
              src={previewUrl}
              alt="Image Preview"
              className="mx-auto mt-4 w-auto max-h-60 rounded-2xl border border-gray-100 shadow-md"
            />
          )}
          {errors.find((e) => e.path[0] === 'image') && (
            <p className="mt-2 text-sm text-red-600">
              {errors.find((e) => e.path[0] === 'image')?.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="caption"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Caption
          </label>
          <textarea
            id="caption"
            name="caption"
            rows={3}
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            className="mt-1 block w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 shadow-sm transition focus:border-pink-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-pink-200"
            placeholder="Write a caption..."
          ></textarea>
          {errors.find((e) => e.path[0] === 'caption') && (
            <p className="mt-2 text-sm text-red-600">
              {errors.find((e) => e.path[0] === 'caption')?.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="flex w-full justify-center rounded-full bg-gradient-to-r from-pink-500 to-yellow-400 px-4 py-3 text-sm font-semibold text-white shadow-lg transition hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-300 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? 'Creating...' : 'Create Post'}
        </button>
      </Form>
    </div>
  );
}
