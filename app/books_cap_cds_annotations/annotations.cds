using LogaliGroup as service from '../../srv/books';

annotate service.BookSets with {
    bookCode        @title: 'Book Code';
    title           @title: 'Title';
    description     @title: 'Description';
    author          @title: 'Author';
    publicationYear @title: 'Publication Year';
    category        @title: 'Category';
    language        @title: 'Language';
    rating          @title: 'Rating';
    stock           @title: 'Stock';
    price           @title: 'Price';
};

annotate service.BookSets with @(
    UI.HeaderInfo: {
        $Type         : 'UI.HeaderInfoType',
        TypeName      : 'Book',
        TypeNamePlural: 'Books',
        Title         : {
            $Type: 'UI.DataField',
            Value: title
    },
    Description   : {
        $Type: 'UI.DataField',
        Value: bookCode
    },
    UI.LineItem   : [
        {
            $Type: 'UI.DataField',
            Value: bookCode
        },
        {
            $Type: 'UI.DataField',
            Value: title
        },
        {
            $Type: 'UI.DataField',
            Value: description
        },
        {
            $Type: 'UI.DataField',
            Value: author
        },
        {
            $Type: 'UI.DataField',
            Value: category_ID
        },
        {
            $Type: 'UI.DataField',
            Value: language_code,
        },
        {
            $Type: 'UI.DataField',
            Value: rating
        },
        {
            $Type: 'UI.DataField',
            Value: stock_code
        },
        {
            $Type: 'UI.DataField',
            Value: price
        }
    ],
});
