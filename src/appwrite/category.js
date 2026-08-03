import conf from "../conf/conf";
import { Client,Databases,ID,Query } from "appwrite";


class CategoryService{
    client=new Client
    databases
    constructor(){
        this.client.setEndpoint(conf.appwriteUrl)
                    .setProject(conf.appwriteProjectId)
        this.databases=new Databases(this.client)
    }
    // Category Service

async createCategory({ name, userId }) {
    try {
        return await this.databases.createDocument(
            conf.appwriteDatabaseId,
            conf.appwriteCategoryCollectionId,
            ID.unique(),
            {
                name,
                userId,
            }
        );
    } catch (error) {
        console.log("Appwrite service :: createCategory :: error", error);
    }
}

async updateCategory(id, { name }) {
    try {
        return await this.databases.updateDocument(
            conf.appwriteDatabaseId,
            conf.appwriteCategoryCollectionId,
            id,
            {
                name,
            }
        );
    } catch (error) {
        console.log("Appwrite service :: updateCategory :: error", error);
    }
}


async getCategories(userId) {
    try {
        return await this.databases.listDocuments(
            conf.appwriteDatabaseId,
            conf.appwriteCategoryCollectionId,
            [
                Query.equal("userId", userId), // or Query.equal("userId", userId) depending on your SDK version
            ]
        );
    } catch (error) {
        console.log("Appwrite service :: getCategories :: error", error);
        return false;
    }
}

async deleteCategory(id) {
    try {
        await this.databases.deleteDocument(
            conf.appwriteDatabaseId,
            conf.appwriteCategoryCollectionId,
            id
        );
        return true;
    } catch (error) {
        console.log("Appwrite service :: deleteCategory :: error", error);
        return false;
    }
}

}

let categoryService=new CategoryService()
export {categoryService}