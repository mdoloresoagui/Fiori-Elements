using {com.logaligroup as entities} from '../db/schema';

service LogaliGroup {
    entity BookSets as projection on entities.Books;
    @readonly
    entity VH_Categories as projection on entities.Categories;
    @readonly
    entity VH_Status as projection on entities.Status;
    @readonly
    entity VH_Year as projection on entities.Years order by year desc;
}