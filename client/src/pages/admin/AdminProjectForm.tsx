import { useState, useEffect, useRef } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useLocation, useParams } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ArrowLeft, Save, X, Image as ImageIcon, Download, Trash2, CheckSquare, Square } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import AdminLayout from "./AdminLayout";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { Project, RoomSections } from "@shared/schema";
import { getRoomSections } from "@shared/schema";

const roomTypes = [
  { id: "living", label: "Living Room" },
  { id: "kitchen", label: "Kitchen" },
  { id: "bedroom", label: "Bedroom" },
  { id: "bathroom", label: "Bathroom" },
  { id: "dining", label: "Dining Room" },
  { id: "foyer", label: "Entrance" },
];

export default function AdminProjectForm() {
  const params = useParams();
  const projectId = params.id;
  const isEditing = projectId && projectId !== "new";
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "interior",
    location: "",
    year: "",
    images: [] as string[],
    roomSections: {} as RoomSections,
    featured: false,
  });

  const [imageUrl, setImageUrl] = useState("");
  const [selectedRoom, setSelectedRoom] = useState("living");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [selectedImages, setSelectedImages] = useState<number[]>([]);
  const MAX_IMAGES_PER_ROOM = 10;

  const { data: existingProject, isLoading } = useQuery<Project>({
    queryKey: ["/api/projects", projectId],
    enabled: !!isEditing,
  });

  useEffect(() => {
    if (existingProject) {
      const roomSections = getRoomSections(existingProject.roomSections);
      setFormData({
        title: existingProject.title,
        description: existingProject.description,
        category: existingProject.category,
        location: existingProject.location || "",
        year: existingProject.year || "",
        images: existingProject.images || [],
        roomSections: roomSections || {},
        featured: existingProject.featured,
      });
      
      // Find first room with images to auto-select
      if (existingProject.category === "interior") {
        const firstRoomWithImages = roomTypes.find(
          room => roomSections && roomSections[room.id as keyof RoomSections]?.length > 0
        );
        if (firstRoomWithImages) {
          setSelectedRoom(firstRoomWithImages.id);
        }
      }
    }
  }, [existingProject]);

  const createMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      const submitData = {
        title: data.title,
        description: data.description,
        category: data.category,
        location: data.location,
        year: data.year,
        featured: data.featured,
        images: data.category === "construction" ? data.images : [],
        roomSections: data.category === "interior" ? JSON.stringify(data.roomSections) : null,
      };
      return apiRequest("POST", "/api/projects", submitData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/projects"] });
      toast({
        title: "Project created",
        description: "Your project has been created successfully.",
      });
      setLocation("/admin/projects");
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to create project. Please try again.",
        variant: "destructive",
      });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      const submitData = {
        title: data.title,
        description: data.description,
        category: data.category,
        location: data.location,
        year: data.year,
        featured: data.featured,
        images: data.category === "construction" ? data.images : [],
        roomSections: data.category === "interior" ? JSON.stringify(data.roomSections) : null,
      };
      return apiRequest("PUT", `/api/projects/${projectId}`, submitData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/projects"] });
      toast({
        title: "Project updated",
        description: "Your project has been updated successfully.",
      });
      setLocation("/admin/projects");
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update project. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.category === "interior") {
      // Check if at least one room has images
      const hasImages = Object.values(formData.roomSections).some(
        (images) => images && images.length > 0
      );
      if (!hasImages) {
        toast({
          title: "No Images",
          description: "Please add at least one image for any room type.",
          variant: "destructive",
        });
        return;
      }
    } else {
      // For construction projects, check images array
      if (formData.images.length === 0) {
        toast({
          title: "No Images",
          description: "Please add at least one image.",
          variant: "destructive",
        });
        return;
      }
    }

    if (isEditing) {
      updateMutation.mutate(formData);
    } else {
      createMutation.mutate(formData);
    }
  };

  const addImage = () => {
    if (imageUrl.trim()) {
      if (formData.category === "interior") {
        const currentRoomImages = formData.roomSections[selectedRoom as keyof RoomSections] || [];
        if (currentRoomImages.length >= MAX_IMAGES_PER_ROOM) {
          toast({
            title: "Limit Reached",
            description: `Maximum ${MAX_IMAGES_PER_ROOM} images per room allowed.`,
            variant: "destructive",
          });
          return;
        }
        setFormData({
          ...formData,
          roomSections: {
            ...formData.roomSections,
            [selectedRoom]: [...currentRoomImages, imageUrl.trim()],
          },
        });
      } else {
        if (formData.images.length >= 30) {
          toast({
            title: "Limit Reached",
            description: "Maximum 30 images allowed per project.",
            variant: "destructive",
          });
          return;
        }
        setFormData({
          ...formData,
          images: [...formData.images, imageUrl.trim()],
        });
      }
      setImageUrl("");
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    setIsUploading(true);
    try {
      for (const file of Array.from(files)) {
        const formDataObj = new FormData();
        formDataObj.append("file", file);
        formDataObj.append("upload_preset", "avighna_projects");
        formDataObj.append("cloud_name", "djlqm8zvt");

        const response = await fetch(
          "https://api.cloudinary.com/v1_1/djlqm8zvt/image/upload",
          {
            method: "POST",
            body: formDataObj,
          }
        );

        if (response.ok) {
          const data = await response.json();
          if (formData.category === "interior") {
            const currentRoomImages = formData.roomSections[selectedRoom as keyof RoomSections] || [];
            if (currentRoomImages.length < MAX_IMAGES_PER_ROOM) {
              setFormData((prev) => ({
                ...prev,
                roomSections: {
                  ...prev.roomSections,
                  [selectedRoom]: [...currentRoomImages, data.secure_url],
                },
              }));
            }
          } else {
            if (formData.images.length < 30) {
              setFormData((prev) => ({
                ...prev,
                images: [...prev.images, data.secure_url],
              }));
            }
          }
        } else {
          toast({
            title: "Upload Failed",
            description: "Failed to upload image to Cloudinary",
            variant: "destructive",
          });
        }
      }
    } catch (error) {
      toast({
        title: "Upload Error",
        description: "Error uploading images",
        variant: "destructive",
      });
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const removeImage = (index: number, room?: string) => {
    if (room) {
      const images = formData.roomSections[room as keyof RoomSections] || [];
      setFormData({
        ...formData,
        roomSections: {
          ...formData.roomSections,
          [room]: images.filter((_, i) => i !== index),
        },
      });
    } else {
      setFormData({
        ...formData,
        images: formData.images.filter((_, i) => i !== index),
      });
    }
    setSelectedImages([]);
  };

  const toggleImageSelection = (index: number) => {
    setSelectedImages(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  const selectAllImages = () => {
    const allIndices = currentRoomImages.map((_, i) => i);
    setSelectedImages(allIndices);
  };

  const deselectAllImages = () => {
    setSelectedImages([]);
  };

  const deleteSelectedImages = (room?: string) => {
    if (selectedImages.length === 0) return;
    
    if (room) {
      const images = formData.roomSections[room as keyof RoomSections] || [];
      setFormData({
        ...formData,
        roomSections: {
          ...formData.roomSections,
          [room]: images.filter((_, i) => !selectedImages.includes(i)),
        },
      });
    } else {
      setFormData({
        ...formData,
        images: formData.images.filter((_, i) => !selectedImages.includes(i)),
      });
    }
    setSelectedImages([]);
    toast({ title: "Images deleted", description: `${selectedImages.length} image(s) removed` });
  };

  const downloadImage = async (url: string, index: number) => {
    try {
      const response = await fetch(url);
      const blob = await response.blob();
      const downloadUrl = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = downloadUrl;
      link.download = `project-image-${index + 1}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(downloadUrl);
    } catch (error) {
      toast({ title: "Download failed", description: "Could not download image", variant: "destructive" });
    }
  };

  const isPending = createMutation.isPending || updateMutation.isPending;
  const isInterior = formData.category === "interior";
  const currentRoomImages = isInterior 
    ? (formData.roomSections[selectedRoom as keyof RoomSections] || [])
    : formData.images;

  if (isEditing && isLoading) {
    return (
      <AdminLayout>
        <div className="text-center py-12 text-muted-foreground">
          Loading project...
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setLocation("/admin/projects")}
            data-testid="button-back"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-serif font-light">
              {isEditing ? "Edit Project" : "New Project"}
            </h1>
            <p className="text-muted-foreground">
              {isEditing
                ? "Update your project details"
                : "Add a new project to your portfolio"}
            </p>
          </div>
        </div>

        <Card>
          <CardContent className="p-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="title">Project Title *</Label>
                <Input
                  id="title"
                  placeholder="e.g., Modern Living Room Makeover"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  required
                  data-testid="input-title"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="category">Category *</Label>
                  <Select
                    value={formData.category}
                    onValueChange={(value) =>
                      setFormData({ ...formData, category: value })
                    }
                  >
                    <SelectTrigger id="category" data-testid="select-category">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="interior">Interior Design</SelectItem>
                      <SelectItem value="construction">Construction</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    placeholder="e.g., Hyderabad"
                    value={formData.location}
                    onChange={(e) =>
                      setFormData({ ...formData, location: e.target.value })
                    }
                    data-testid="input-location"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="year">Year</Label>
                <Input
                  id="year"
                  placeholder="e.g., 2024"
                  value={formData.year}
                  onChange={(e) =>
                    setFormData({ ...formData, year: e.target.value })
                  }
                  data-testid="input-year"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description *</Label>
                <Textarea
                  id="description"
                  placeholder="Describe the project, the work done, materials used, etc."
                  rows={5}
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  required
                  data-testid="input-description"
                />
              </div>

              {/* Image Upload Section */}
              <div className="space-y-4 border-t pt-6">
                <div className="flex items-center justify-between">
                  <Label>Project Images *</Label>
                  {isInterior && (
                    <span className="text-xs text-muted-foreground">
                      {currentRoomImages.length}/{MAX_IMAGES_PER_ROOM} images for {roomTypes.find(r => r.id === selectedRoom)?.label}
                    </span>
                  )}
                </div>

                {isInterior && (
                  <div className="space-y-2">
                    <Label htmlFor="room-select">Select Room Type for Images</Label>
                    <Select value={selectedRoom} onValueChange={setSelectedRoom}>
                      <SelectTrigger id="room-select" data-testid="select-room-upload">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {roomTypes.map((room) => (
                          <SelectItem key={room.id} value={room.id}>
                            {room.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}

                <div className="space-y-2">
                  <div className="flex gap-2">
                    <Input
                      placeholder="Paste image URL"
                      value={imageUrl}
                      onChange={(e) => setImageUrl(e.target.value)}
                      disabled={currentRoomImages.length >= MAX_IMAGES_PER_ROOM}
                      data-testid="input-image-url"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      onClick={addImage}
                      disabled={currentRoomImages.length >= MAX_IMAGES_PER_ROOM || !imageUrl.trim()}
                      data-testid="button-add-image"
                    >
                      Add URL
                    </Button>
                  </div>
                  <div className="flex gap-2">
                    <Input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleImageUpload}
                      disabled={isUploading || currentRoomImages.length >= MAX_IMAGES_PER_ROOM}
                      data-testid="input-image-upload"
                      className="flex-1"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      disabled={!fileInputRef.current?.files?.length || isUploading || currentRoomImages.length >= MAX_IMAGES_PER_ROOM}
                      data-testid="button-upload-images"
                    >
                      {isUploading ? "Uploading..." : "Upload"}
                    </Button>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground">
                  {isInterior
                    ? `Upload up to ${MAX_IMAGES_PER_ROOM} images per room type. Select different rooms to upload images for each.`
                    : "Upload up to 30 images for this project."} Cloudinary handles storage automatically.
                </p>

                {currentRoomImages.length > 0 && (
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-medium">
                        {isInterior 
                          ? `${roomTypes.find(r => r.id === selectedRoom)?.label} Images`
                          : "Project Images"}
                        <span className="text-muted-foreground font-normal ml-2">
                          ({currentRoomImages.length} images)
                        </span>
                      </h4>
                      <div className="flex gap-2">
                        {selectedImages.length === 0 ? (
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={selectAllImages}
                            data-testid="button-select-all"
                          >
                            <CheckSquare className="h-4 w-4 mr-1" />
                            Select All
                          </Button>
                        ) : (
                          <>
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={deselectAllImages}
                              data-testid="button-deselect-all"
                            >
                              <Square className="h-4 w-4 mr-1" />
                              Deselect
                            </Button>
                            <Button
                              type="button"
                              variant="destructive"
                              size="sm"
                              onClick={() => deleteSelectedImages(isInterior ? selectedRoom : undefined)}
                              data-testid="button-delete-selected"
                            >
                              <Trash2 className="h-4 w-4 mr-1" />
                              Delete ({selectedImages.length})
                            </Button>
                          </>
                        )}
                      </div>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                      {currentRoomImages.map((url, index) => (
                        <div
                          key={index}
                          className={`relative aspect-video rounded-md overflow-hidden bg-muted border-2 transition-colors ${
                            selectedImages.includes(index) ? 'border-primary' : 'border-transparent'
                          }`}
                        >
                          <img
                            src={url}
                            alt={`Image ${index + 1}`}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = "";
                              (e.target as HTMLImageElement).alt = "Failed to load";
                            }}
                          />
                          <div className="absolute top-2 left-2">
                            <Checkbox
                              checked={selectedImages.includes(index)}
                              onCheckedChange={() => toggleImageSelection(index)}
                              className="bg-white/90 border-gray-400"
                              data-testid={`checkbox-image-${index}`}
                            />
                          </div>
                          <div className="absolute top-2 right-2 flex gap-1">
                            <button
                              type="button"
                              onClick={() => downloadImage(url, index)}
                              className="w-6 h-6 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-black/90"
                              data-testid={`button-download-image-${index}`}
                              title="Download image"
                            >
                              <Download className="h-3 w-3" />
                            </button>
                            <button
                              type="button"
                              onClick={() => removeImage(index, isInterior ? selectedRoom : undefined)}
                              className="w-6 h-6 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-red-600"
                              data-testid={`button-remove-image-${index}`}
                              title="Delete image"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {currentRoomImages.length === 0 && (
                  <div className="border-2 border-dashed rounded-md p-8 text-center">
                    <ImageIcon className="h-10 w-10 text-muted-foreground mx-auto mb-2" />
                    <p className="text-muted-foreground">
                      No images added yet. Add image URLs or upload files above.
                    </p>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between p-4 rounded-md bg-muted/50">
                <div>
                  <Label htmlFor="featured" className="font-medium">
                    Featured Project
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    Show this project on the homepage
                  </p>
                </div>
                <Switch
                  id="featured"
                  checked={formData.featured}
                  onCheckedChange={(checked) =>
                    setFormData({ ...formData, featured: checked })
                  }
                  data-testid="switch-featured"
                />
              </div>

              <div className="flex gap-4 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setLocation("/admin/projects")}
                  data-testid="button-cancel"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={isPending}
                  className="flex-1"
                  data-testid="button-save"
                >
                  <Save className="mr-2 h-4 w-4" />
                  {isPending
                    ? "Saving..."
                    : isEditing
                    ? "Update Project"
                    : "Create Project"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
