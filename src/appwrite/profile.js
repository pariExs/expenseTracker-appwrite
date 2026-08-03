import { Client, Databases, Storage, ID, Query } from "appwrite";
import conf from "../conf/conf";

class ProfileService {
    client = new Client();
    databases;
    storage;

    constructor() {
        this.client
            .setEndpoint(conf.appwriteUrl)
            .setProject(conf.appwriteProjectId);

        this.databases = new Databases(this.client);
        this.storage = new Storage(this.client);
    }

    // Create profile
    async createProfile({ userId, featuredImage }) {
        try {
            return await this.databases.createDocument(
                conf.appwriteDatabaseId,
                conf.appwriteProfileCollectionId,
                ID.unique(),
                {
                    userId,
                    featuredImage,
                }
            );
        } catch (error) {
            console.log("Appwrite service :: createProfile :: error", error);
            return false;
        }
    }


    // Upload profile image
    async uploadFeaturedImage(file) {
        try {
            return await this.storage.createFile(
                conf.appwriteBucketId,
                ID.unique(),
                file
            );
        } catch (error) {
            console.log("Appwrite service :: uploadFeaturedImage :: error", error);
            return false;
        }
    }


    // Get image preview
    getFeaturedImagePreview(fileId) {
        return this.storage.getFilePreview(
            conf.appwriteBucketId,
            fileId
        );
    }


    // Get profile by document id
    async getProfile(id) {
        try {
            return await this.databases.getDocument(
                conf.appwriteDatabaseId,
                conf.appwriteProfileCollectionId,
                id
            );
        } catch (error) {
            console.log("Appwrite service :: getProfile :: error", error);
            return false;
        }
    }


    // Get profile using userId
    async getProfileByUserId(userId) {
        try {
            return await this.databases.listDocuments(
                conf.appwriteDatabaseId,
                conf.appwriteProfileCollectionId,
                [
                    Query.equal("userId", [userId])
                ]
            );
        } catch (error) {
            console.log("Appwrite service :: getProfileByUserId :: error", error);
            return false;
        }
    }


    // Update profile image
    async updateProfile(id, { featuredImage }) {
        try {
            return await this.databases.updateDocument(
                conf.appwriteDatabaseId,
                conf.appwriteProfileCollectionId,
                id,
                {
                    featuredImage,
                }
            );
        } catch (error) {
            console.log("Appwrite service :: updateProfile :: error", error);
            return false;
        }
    }


    // Delete profile
    async deleteProfile(id) {
        try {
            await this.databases.deleteDocument(
                conf.appwriteDatabaseId,
                conf.appwriteProfileCollectionId,
                id
            );

            return true;
        } catch (error) {
            console.log("Appwrite service :: deleteProfile :: error", error);
            return false;
        }
    }


    // Delete image from bucket
    async deleteFeaturedImage(fileId) {
        try {
            await this.storage.deleteFile(
                conf.appwriteBucketId,
                fileId
            );

            return true;
        } catch (error) {
            console.log("Appwrite service :: deleteFeaturedImage :: error", error);
            return false;
        }
    }
}

const profileService = new ProfileService();

export default profileService;
