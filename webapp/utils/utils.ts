import Context from "sap/ui/model/odata/v4/Context";
/**
 * @namespace com.logaligroup.books.utils
 */
export default class Utils {
    public copy(bindingContext: Context): object {
        let data = {
            bookCode: bindingContext.getProperty("bookCode"),
            title: bindingContext.getProperty("title"),
            description: bindingContext.getProperty("description"),
            author: bindingContext.getProperty("author"),
            category_ID: bindingContext.getProperty("category_ID"),
            language_code: bindingContext.getProperty("language_code"),
            publicationYear: bindingContext.getProperty("publicationYear"),
            rating: bindingContext.getProperty("rating"),
            stock_code: bindingContext.getProperty("stock_code"),
            price: bindingContext.getProperty("price"),
            currency_code: bindingContext.getProperty("currency_code")
        }
        return data;
    }
}