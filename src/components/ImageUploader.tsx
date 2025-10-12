"use client";

import { useState } from 'react';
import { getStorage, ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { useFirebase } from '@/firebase';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Upload, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface ImageUploaderProps {
  universityId: string;
  onImageUpload: (url: string) => void;
}

export default function ImageUploader({ universityId, onImageUpload }: ImageUploaderProps) {
  const { firebaseApp, user } = useFirebase();
  const [file, setFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const { toast } = useToast();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      const selectedFile = event.target.files[0];
      if (selectedFile.size > 5 * 1024 * 1024) { // 5MB limit
        toast({
          variant: "destructive",
          title: "File too large",
          description: "Please select an image smaller than 5MB.",
        });
        return;
      }
      setFile(selectedFile);
    }
  };

  const handleUpload = async () => {
    if (!file) {
      toast({ title: "No file selected", description: "Please choose an image to upload." });
      return;
    }
    if (!user) {
      toast({ variant: "destructive", title: "Not authenticated", description: "You must be signed in to upload images." });
      return;
    }
    if (!firebaseApp) return;

    setIsUploading(true);
    const storage = getStorage(firebaseApp);
    const storageRef = ref(storage, `universities/${universityId}/${file.name}`);

    try {
      const snapshot = await uploadBytes(storageRef, file);
      const downloadURL = await getDownloadURL(snapshot.ref);

      onImageUpload(downloadURL);

      toast({
        title: "Upload successful!",
        description: "The university image has been updated.",
      });
    } catch (error) {
      console.error("Upload failed:", error);
      toast({
        variant: "destructive",
        title: "Upload failed",
        description: "Could not upload image. Please try again.",
      });
    } finally {
      setIsUploading(false);
      setFile(null);
    }
  };

  return (
    <div className="flex flex-col items-center gap-2 rounded-lg border border-border bg-card p-4 shadow-sm">
        <label htmlFor="file-upload" className="w-full">
            <Button asChild variant="outline" className="w-full cursor-pointer">
                <div>
                <Upload className="mr-2 h-4 w-4" />
                Choose Image
                </div>
            </Button>
            <Input id="file-upload" type="file" accept="image/png, image/jpeg, image/webp" onChange={handleFileChange} className="sr-only" />
        </label>

      {file && <p className="text-xs text-muted-foreground truncate w-full text-center">{file.name}</p>}
      
      {file && (
        <Button onClick={handleUpload} disabled={isUploading} className="w-full">
          {isUploading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Uploading...
            </>
          ) : (
            'Upload Image'
          )}
        </Button>
      )}
    </div>
  );
}
