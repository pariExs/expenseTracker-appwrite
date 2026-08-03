import conf from "../conf/conf";
import { Client, Databases, ID, Query } from "appwrite";


class BudgetService {
    client = new Client();
    databases;

    constructor() {
        this.client
            .setEndpoint(conf.appwriteUrl)
            .setProject(conf.appwriteProjectId);

        this.databases = new Databases(this.client);
    }

    // Create Budget
    async createBudget({ name, amount, categoryId, userId }) {
        try {
            return await this.databases.createDocument(
                conf.appwriteDatabaseId,
                conf.appwriteBudgeCollectionId,
                ID.unique(),
                {
                    name,
                    amount,
                    categoryId,
                    userId,
                }
            );
        } catch (error) {
            console.log("Appwrite service :: createBudget :: error", error);
            return false;
        }
    }


    // Update Budget
    async updateBudget(id, { name, amount, categoryId }) {
        try {
            return await this.databases.updateDocument(
                conf.appwriteDatabaseId,
                conf.appwriteBudgeCollectionId,
                id,
                {
                    name,
                    amount,
                    categoryId,
                }
            );
        } catch (error) {
            console.log("Appwrite service :: updateBudget :: error", error);
            return false;
        }
    }


    // Get All Budgets of User
    async getBudgets(userId) {
        try {
            return await this.databases.listDocuments(
                conf.appwriteDatabaseId,
                conf.appwriteBudgeCollectionId,
                [
                    Query.equal("userId", userId)
                ]
            );
        } catch (error) {
            console.log("Appwrite service :: getBudgets :: error", error);
            return false;
        }
    }


    // Get Single Budget
    async getBudget(id) {
        try {
            return await this.databases.getDocument(
                conf.appwriteDatabaseId,
                conf.appwriteBudgeCollectionId,
                id
            );
        } catch (error) {
            console.log("Appwrite service :: getBudget :: error", error);
            return false;
        }
    }


    // Delete Budget
    async deleteBudget(id) {
        try {
            await this.databases.deleteDocument(
                conf.appwriteDatabaseId,
                conf.appwriteBudgeCollectionId,
                id
            );

            return true;
        } catch (error) {
            console.log("Appwrite service :: deleteBudget :: error", error);
            return false;
        }
    }
}


const budgetService = new BudgetService();

export { budgetService };
