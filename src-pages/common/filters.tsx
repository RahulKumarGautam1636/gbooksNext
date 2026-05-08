// @ts-nocheck
'use client';
import React, { useEffect, useRef, useState } from 'react';
import { Grid3x3, List, Search, X, ChevronUp } from 'lucide-react';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import { useLocation, useNavigate } from '@/lib/router';
import qs from 'query-string';
import { escape, getFrom, GridLoader, NoContent } from '@/components/utils';
import { baseUrl } from '@/constants';
import { ProductCard } from '@/components/utils/pharmacy';

type CategorySelectionState = {
  pharmacy: boolean;
  eyeDrop: boolean;
  inhaler: boolean;
  pediatric: boolean;
  h1Restricted: boolean;
};

type ProductListItem = Record<string, unknown> & {
  PageCnt?: number;
};

type ProductsListState = {
  loading: boolean;
  data: {
    itemMasterCollection: ProductListItem[];
  };
  err: {
    status: boolean;
    msg: string | number;
  };
};

type FilterItem = Record<string, string | number | boolean | undefined> & {
  isSelected?: boolean;
};

type FilterGroups = {
  categories: FilterItem[];
  subCategories: FilterItem[];
  brands: FilterItem[];
};

type FilterGroupName = keyof FilterGroups;

type SortByOption = {
  name: string;
  id: number;
  value: string;
};

const initialCategories: CategorySelectionState = {
  pharmacy: true,
  eyeDrop: false,
  inhaler: false,
  pediatric: false,
  h1Restricted: false,
};

export default function FilteredProducts() {
  const [searchText, setSearchText] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('name-az');
  const [hideOutOfStock, setHideOutOfStock] = useState(false);
  const [showLess, setShowLess] = useState(true);
  
  const [categories, setCategories] = useState(initialCategories);

  const selectedFilters = [
    { id: 'pharmacy', label: 'Pharmacy' },
    { id: 'hygiene', label: 'Hygiene, Men & Women' },
    { id: 'oral', label: 'Oral liquid & Syrup' }
  ];

  const handleCategoryChange = (key: keyof CategorySelectionState) => {
    setCategories(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const removeFilter = (filterId: string) => {
    console.log('Remove filter:', filterId);
  };

  const clearAllFilters = () => {
    setCategories({
      ...initialCategories,
      pharmacy: false,
    });
  };

  // -----------------------------------------------------------------------------------------------------

    
    const siteData = useSelector((i: RootState) => i.siteData) 
    // const breadCrumbAction = useSelector((i: RootState) => i.breadCrumbAction) 
    const compCode = useSelector((i: RootState) => i.compCode) 
    const modals = useSelector((i: RootState) => i.modals) 
    // const modalAction = useSelector((i: RootState) => i.modalAction) 
    const isMobile = useSelector((i: RootState) => i.isMobile) 
    const appData = useSelector((i: RootState) => i.appData) 
    const locationId = appData.location.LocationId;
    // const globalDataAction = useSelector((i: RootState) => i.globalDataAction) 
    const userInfo = useSelector((i: RootState) => i.user) 
    const isLoggedIn = useSelector((i: RootState) => i.isLoggedIn) 
    // const filterData = useSelector((i: RootState) => i.filterData) 
    // const filterAction = useSelector((i: RootState) => i.filterAction) 
    const vType = useSelector((i: RootState) => i.company.vType)
    const selectedCompany = useSelector((i: RootState) => i.companies.selected)


    const isRestaurant = (vType === 'RESTAURANT' || vType === 'HOTEL' || vType === 'RESORT');
    const b2bMode = appData.userRegType.CodeValue === 'Retailer';
    const isHospital = (vType === 'ErpHospital'); 
    const isRent = vType === 'rent';    

    const navigate = useNavigate();    
    const location = useLocation();
    const queryString = qs.parse(location.search.startsWith('?') ? location.search.slice(1) : location.search, { decode: true }); 

    const getField = (key: string): string => {
      const value = queryString[key];
      if (Array.isArray(value)) {
        return value[0] != null ? String(value[0]) : '';
      }
      return value != null ? String(value) : '';
    };

    const filterCategoryName = escape(getField('head')).unswap;                            // head and subHead are used only to show heading on first load of filterpage.
    const filterSubCategoryName = escape(getField('subHead')).unswap;
    const currPage = getField('page') || '1';

    const [heading, setHeading] = useState({ heading: '', subHeading: '' });
    const [productsList, setProductsList] = useState<ProductsListState>({loading: true, data: {itemMasterCollection: []}, err: {status: false, msg: ''}});
    const [hasMore, setHasMore] = useState(true);
    const targetRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        if (currPage) {
            setActivePage(parseInt(currPage));
        };
    },[currPage])

    // Observe scroll position
    useEffect(() => {
        const observer = new IntersectionObserver(
        entries => {
            if (entries[0].isIntersecting) {
            if (!hasMore) return;
                if (productsList.loading) return;
                let newQueryString = { ...queryString, page: parseInt(currPage) + 1 };
                let parsed = qs.stringify(newQueryString);
                setTimeout(() => {
                    navigate(`?${parsed}`);
                }, 300);
            }
        },
        { threshold: 0.1 }
        );

        if (targetRef.current) observer.observe(targetRef.current);

        return () => observer.disconnect();
    }, [hasMore, currPage, productsList.loading]);

    useEffect(() => {
        // setProductsList({loading: true, data: {itemMasterCollection: []}, err: {status: false, msg: ''}})
        setHasMore(true)
        window.scrollTo(0, 0);
        let newQueryString = { ...queryString, page: 1 };
        let parsed = qs.stringify(newQueryString);
        navigate(`?${parsed}`);
    }, [queryString.catVal, queryString.subCatVal, queryString.brands, queryString.sortBy, queryString.query, queryString.hideOutStock])

    
    useEffect(() => {
        setHeading({ heading: filterCategoryName, subHeading: filterSubCategoryName });
    }, [filterCategoryName, filterSubCategoryName])

    const [activePage, setActivePage] = useState(0);
    const sortByOpenRef = useRef<HTMLDivElement | null>(null);
    const [filterActive, setFilterActive] = useState(false);  

    // useEffect(() => {
    // breadCrumbAction({links: [{name: 'Home', link: '/'}, {name: filterCategoryName, link: '/filterPage'}], activeLink: '/filterPage'});
    // },[breadCrumbAction, filterCategoryName])    

    useEffect(() => {
      const onBodyClick = (event: MouseEvent) => {
        if (sortByOpenRef.current && event.target instanceof Node && sortByOpenRef.current.contains(event.target)) return;                          // Return if click is triggered from search field form or it's inner elements.
            setSortByOpen(false);                                                                                       // close select element only if click is triggered rest of the elements (outer body).                                                                                         // close cart dropdown only if click is triggered rest of the elements (outer body).
        }
        document.body.addEventListener('click', onBodyClick, { capture: true });                                                // Add eventlistener on component mount.
        return () => document.body.removeEventListener('click', onBodyClick, { capture: true });                                // Remove Eventlistener on component unmount.
    }, [])

    const initTab = isRent ? 'list-view' : 'grid-view';    
    const [tabActive, setTabActive] = useState(initTab); 
    const [goto, setGoto] = useState('');

    const nextPage = () => {
        // if (activePage >= totalPages) return;
        let newQueryString = { ...queryString, page: activePage + 1 };
        let parsed = qs.stringify(newQueryString);
        navigate(`?${parsed}`);
        // scrollToContent(filterResultsRef);
    }
        
    const previousPage = () => {
        // if (activePage !== 1) return setActivePage(activePage-1);
        if (activePage !== 1) {
            let newQueryString = { ...queryString, page: activePage - 1 };
            let parsed = qs.stringify(newQueryString);
            navigate(`?${parsed}`);
            // scrollToContent(filterResultsRef);
        }
    };

    const gotoPage = (pageNumber: number) => {
        if (pageNumber >= 1 && pageNumber <= totalPages) {
            let newQueryString = { ...queryString, page: pageNumber };
            let parsed = qs.stringify(newQueryString);
            navigate(`?${parsed}`);
            // scrollToContent(filterResultsRef);
            setGoto('');
        } else {
            alert('Please enter a valid page number.');
        }
    }

    const visibleItems = 20;                                                 // Number of items currently visible on the page.
    const lastProductIndex = activePage*visibleItems;
    const totalProducts = productsList.data.itemMasterCollection.length;
    //   const totalPages = Math.ceil(totalProducts / visibleItems);
    const totalPages = productsList.data.itemMasterCollection[0]?.PageCnt || 1;

    // --------------------------------------------------------------------------------------------------------------------------------

    const [filters, setFilters] = useState<FilterGroups>({ categories: [], subCategories: [], brands: [] }); 
      const [hideOutOfStockItems, setHideOutOfStockItems] = useState('N');
      const [searchTerm, setSearchTerm] = useState('');
      const [sortByOpen, setSortByOpen] = useState(false);
      const [sortBySelected, setSortBySelected] = useState<SortByOption>({ name: 'Name (A - Z)', id: 2, value: 'NameASC'}); 
      const filterResultsRef = useRef<HTMLDivElement | null>(null);
      let visibleCount = 5;
    
    //   if (compCode === TAKE_HOME_ID) visibleCount = 20;
      const [maxItems, setMaxItems] = useState<Record<FilterGroupName, number>>({ categories: visibleCount, subCategories: visibleCount, brands: visibleCount });
    
      const sortByOptions: SortByOption[] = [
        { name: 'Name (A - Z)', id: 2, value: 'NameASC'},
        { name: 'Name (Z - A)', id: 3, value: 'NameDESC'},
        { name: 'Price (Low > High)', id: 4, value: 'PriceASC'},
        { name: 'Price (High > Low)', id: 5, value: 'PriceDESC'},
      ]
    
      const handleSelect = (catName: FilterGroupName, catIdName: string, item: FilterItem) => {
        let allFilterData = { ...filters };
        let targetCategory = allFilterData[catName];
        let toggleIsSelected = targetCategory.map(i => i[catIdName] === item[catIdName] ? { ...i, isSelected: !i.isSelected} : i);
        setFilters(pre => ({ ...pre, [catName]: toggleIsSelected }));
      }
    
      useEffect(() => {
        if (siteData.categories.loading) return;
    
        let catIds = getField('catVal').split(',');
        let subCatIds = getField('subCatVal').split(',');
        let brandsNames = getField('brands').split(',');
        // let brandsNames = (escape(getField('brands')).unswap).split(',');
        let query = getField('query');
        let sortBy = getField('sortBy') || 'NameASC';
        let hideOutStock = getField('hideOutStock') || 'N';
        let categories = insertStatus(siteData.categories.LinkCategoryList, 'Parent', catIds);
        let subCategories = insertStatus([...new Map(siteData.categories.LinkSubCategoryList.map((item: FilterItem) => [item['CategoryId'], item])).values()], 'CategoryId', subCatIds);
        let brands  = insertStatus(siteData.products.ItemBrandList, 'Text', brandsNames);
        setSearchTerm(query);
        const selectedSortBy = sortByOptions.find(i => i.value === sortBy);
        setSortBySelected(selectedSortBy ?? sortByOptions[0]);
        setHideOutOfStockItems(hideOutStock);
        setFilters({ categories: categories, subCategories: subCategories, brands: brands });
      }, [siteData.categories.LinkCategoryList, siteData.categories.LinkSubCategoryList, siteData.categories.loading, queryString.catVal, queryString.subCatVal, queryString.brands, queryString.query, queryString.sortBy])          // siteData.categories.LinkSubCategoryList resets the selected filters to initial state when globalData.location.locationId changes.
    
      const insertStatus = (arr: FilterItem[], idName: string, activeCategoryIdList: string[]) => {
        if (activeCategoryIdList) {
            return arr.map(i => (activeCategoryIdList.includes((i[idName]).toString())) ? { ...i, isSelected: true } : { ...i, isSelected: false });
        }
        return arr.map(i => ({ ...i, isSelected: false }));
      }
    
      const handleFilterForm = (e: React.FormEvent<HTMLFormElement> | React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        setHeading({ heading: 'Filtered Products', subHeading: '' });
        handleFilters(sortBySelected.value);
        setFilterActive(false);
      }
    
      const handleFilters = (sortByValue: string) => {
        let selectedCategories = getSelectedItems('categories', 'Parent');
        let selectedSubCategories = getSelectedItems('subCategories', 'CategoryId');
        let selectedBrands = getSelectedItems('brands', 'Text');
        let newQueryString = { ...queryString, catVal: selectedCategories, subCatVal: selectedSubCategories, brands: selectedBrands, sortBy: sortByValue, query: searchTerm, page: '1', hideOutStock: hideOutOfStockItems };
        let parsed = qs.stringify(newQueryString);
        navigate(`?${parsed}`);
      }
    
      const handleShowAll = (name: FilterGroupName) => {
        if (maxItems[name] === 5) return setMaxItems(pre => ({ ...pre, [name]: filters[name].length }));
        setMaxItems(pre => ({ ...pre, [name]: 5 }));
      }
    
      const makeFilterRequest = async (reset: boolean) => {
    
        let categories = getField('catVal');
        let subCategories = getField('subCatVal');
        let brands = getField('brands');
        // let brands = escape(getField('brands')).unswap;
        let sortBy = getField('sortBy') || 'NameASC';
        let query = getField('query');
        let hideOutStock = getField('hideOutStock') || 'N';
        let data = { categories: categories, subCategories: subCategories, brands: brands };
    
        if (isRent) {
            // let categoryNames = data.categories.split(',');
            // let currentItems = categoryNames.map(i => (siteData.itemMasterCollection.filter(x => x.id === Number(i))).map(k => k.data).reduce((t, p) => ([...t, ...p]))).reduce((t, p) => ([...t, ...p]));
            // setProductsList({loading: false, data: {itemMasterCollection: currentItems}, err: {status: false, msg: ''}})
        } else {
            if (!selectedCompany.EncCompanyId) return console.log('No selected company EncCompanyId found.');         // labtest also uses this page so we using selectedCompany instead of compcode.
            try {
                const res = await getFrom(`${baseUrl}/api/Item/GetItemFilterPaging?CID=${selectedCompany.EncCompanyId}&SearchStr=${query}&CategoryIdList=${data.categories}&SubCategoryIdList=${data.subCategories}&MFGList=${data.brands}&LOCID=${locationId}&SortBy=${sortBy}&ExcludeOutOfStock=${hideOutStock}&PageNo=${currPage}&PageSize=20`, {}, setProductsList);  
                if (res) {
                    if (!res.data.itemMasterCollection.length) {
                        setProductsList(pre => ({...pre, loading: false})); 
                        setHasMore(false)
                        return;
                    }
                    if (reset) {
                        setProductsList({loading: false, data: { itemMasterCollection: res.data.itemMasterCollection }, err: {status: false, msg: ''}})
                    } else {
                        setProductsList(pre => ({...res, data: { itemMasterCollection: [...pre.data.itemMasterCollection, ...res.data.itemMasterCollection] }}))
                    }
                } else {
                    setHasMore(false);            
                    alert('Something went wrong. Please try later.');
                } 
            } catch (error) {
                setHasMore(false);            
                alert('An Error occured. Please try later.');
                console.log(error);
            }
        }
      }
    
      const getSelectedItems = (keyName: FilterGroupName, idName: string) => {
        let selectedItems = filters[keyName].filter(i => i.isSelected === true);
        let itemsString = selectedItems.map(i => i[idName]).join(',');
        return itemsString;
      }
    
        const renderCategory = (keyName: FilterGroupName, idName: string, textName: string) => filters[keyName].slice(0, maxItems[keyName]).map(i => (
            // <li key={i[idName]}><input id={i[idName]} checked={i.isSelected} onChange={() => handleSelect(keyName, idName, i)} type="checkbox" name="product-categori"/><label htmlFor={i[idName]}>{i[textName]}</label> </li>
            <label key={String(i[idName])} className="flex items-center gap-2 cursor-pointer">
              <input id={String(i[idName])} checked={Boolean(i.isSelected)} onChange={() => handleSelect(keyName, idName, i)} type="checkbox" name="product-categori" className="w-4 h-4 rounded border-gray-300 text-blue-600" />
              <span className="text-sm text-gray-700">{String(i[textName] ?? '')}</span>
            </label>
        ));

    //   const renderCategory = (keyName, idName, textName) => filters[keyName].slice(0, maxItems[keyName]).map(i => <li key={i[idName]}><img height={20} src={`/images/brands-logo/${i[textName]}.png`} /><label htmlFor={i[idName]}>{i[textName]}</label> </li>);


    
      const renderCount = (catName: FilterGroupName) => {
        if (filters[catName].length < 5) return;
        let hiddenItems = filters[catName].length - maxItems[catName];
        return (
            <button onClick={() => handleShowAll(catName)} className="cursor-pointer flex items-center gap-1 mt-3 text-sm text-blue-600 hover:text-blue-700">
                {hiddenItems === 0 ? '' : hiddenItems} {hiddenItems === 0 ? 'Show less' : 'more'}
                <ChevronUp size={16} className={hiddenItems === 0 ? 'rotate(180deg)' : 'none'} />
            </button>
        )
      }
    
        const renderSelectedItemButtons = (catName: FilterGroupName, idName: string, textName: string) => {
        let selectedCategories = filters[catName].filter(i => i.isSelected === true);
        return selectedCategories.map(i => (
            // <button key={i[idName]} onClick={() => handleSelect(catName, idName, i)} className="btn-clear-all"><i className="fas fa-times"></i> {i[textName]}</button>
          <button key={String(i[idName])} onClick={() => handleSelect(catName, idName, i)} className="flex items-center gap-1 px-1.5 py-1 bg-gray-100 text-gray-800 text-xs rounded-lg hover:from-blue-200 hover:to-indigo-200 transition-all border border-gray-300 cursor-pointer">
            <X size={12} /> {String(i[textName] ?? '')}
            </button>
        ))
      }

    
        const uncheckAll = (arr: FilterItem[]) => arr.map(i => ({ ...i, isSelected: false }));  
    
      const clearAll = () => {
        setHideOutOfStockItems('N');
        let categories = uncheckAll(siteData.categories.LinkCategoryList);
        let subCategories = uncheckAll([...new Map(siteData.categories.LinkSubCategoryList.map((item: FilterItem) => [item['CategoryId'], item])).values()]);
        let brands  = uncheckAll(siteData.products.ItemBrandList);
        setFilters({ categories: categories, subCategories: subCategories, brands: brands });
        setSearchTerm('');
      }
      
      useEffect(() => {
        // let controller = new AbortController();
        if (!hasMore) return;
        setProductsList({loading: true, data: {itemMasterCollection: []}, err: {status: false, msg: ''}})
        makeFilterRequest(true);
        // return () => controller.abort();
      }, [locationId, siteData.categories.LinkCategoryList, siteData.categories.LinkSubCategoryList, siteData.products.ItemBrandList, queryString.catVal, queryString.subCatVal, queryString.brands, queryString.sortBy, queryString.query, queryString.hideOutStock])
    
    
      useEffect(() => {
        if (currPage == '1') return;
        makeFilterRequest(false);
      }, [currPage])
    
      const handleSortBy = (item: SortByOption) => {
        setSortBySelected(item); 
        setSortByOpen(false);
        handleFilters(item.value);
      }
      
    //   let table = globalData.restaurant.table;
    //   const selectMember = () => {
    //     if (!isLoggedIn) return modalAction('LOGIN_MODAL', true);
    //     modalAction('MEMBER_SELECT_MODAL', true);
    //   }

    const renderProducts = (data: ProductsListState) => {
      if (data.err.status) {
        return <div className='text-center py-5'><h2 className="text-danger mark">An error occured, please try again later. Error code: <span className='text-dark'>{data.err.msg}</span></h2></div>;
      } else {
        return productsList.data.itemMasterCollection.map((item, index) => {
                  return <ProductCard type={viewMode} data={item} key={index} />
              })
      }
    }

  return (
    <div className="flex min-h-screen bg-blue-50">
      <div className="w-80 bg-white shadow-1 mb-4 p-5">
        <div className="mb-4">
          <h2 className="text-base font-bold mb-3 bg-clip-text text-gray-700">ADVANCE FILTERS</h2>
          <form onSubmit={handleFilterForm} className="flex">
            <input onChange={(e) => setSearchTerm(e.target.value)} value={searchTerm} name="query" type="text" placeholder="Search by name" className="flex-1 px-3 py-1.5 text-sm border border-gray-300 rounded-tl-lg rounded-bl-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent bg-white/50" />
            <button onClick={handleFilterForm} className="px-3 py-1.5 text-sm bg-gradient-to-r from-blue-500 to-indigo-500 text-white border-0 rounded-tr-lg rounded-br-lg hover:from-blue-600 hover:to-indigo-600 transition-all shadow-md hover:shadow-lg">Search</button>
          </form>
        </div>

        <div className="mb-4">
          <h3 className="text-sm font-bold mb-3 pb-2 border-b border-gray-200">SELECTED FILTERS</h3>
          <div className="flex flex-wrap gap-1.5">
            {renderSelectedItemButtons('categories', 'Parent', 'ParentDesc')}
            {renderSelectedItemButtons('subCategories', 'CategoryId', 'CategoryDesc')}
            {renderSelectedItemButtons('brands', 'Text', 'Text')}
            <button onClick={clearAll} className="flex items-center gap-1 px-1.5 py-1 bg-gray-700 text-xs text-white border border-gray-300 rounded-lg cursor-pointer">
              <X size={12} /> Clear All
            </button>
          </div>
        </div>

        <div className="mb-6">
          <label className="flex items-center gap-2 cursor-pointer">
            <input id="stocks" type="checkbox" onChange={() => setHideOutOfStockItems(hideOutOfStockItems === 'Y' ? 'N' : 'Y')} checked={hideOutOfStockItems === 'Y' ? true : false} name="product-stocks" className="w-4 h-4 rounded border-gray-300" />
            <label htmlFor="stocks" className="text-sm text-gray-700">Hide out of stock items</label>
          </label>
        </div>

        {filters.categories.length ? <div className="mb-4">
          <h3 className="text-sm font-bold mb-3 pb-2 border-b border-gray-300">CATEGORIES</h3>
          <div className="space-y-3">
            {renderCategory('categories', 'Parent', 'ParentDesc')}
          </div>
          {renderCount('categories')}
        </div> : null}

        {filters.subCategories.length ? <div className="mb-4">
          <h3 className="text-sm font-bold mb-3 pb-2 border-b border-gray-300">SUB CATEGORIES</h3>
          <div className="space-y-3">
            {renderCategory('subCategories', 'CategoryId', 'CategoryDesc')}
          </div>
          {renderCount('subCategories')}
        </div> : null}

        {filters.brands.length ? <div className="mb-4">
          <h3 className="text-sm font-bold mb-3 pb-2 border-b border-gray-300">BRANDS</h3>
          <div className="space-y-3">
            {renderCategory('brands', 'Text', 'Text')}
          </div>
          {renderCount('brands')}
        </div> : ''} 

        <button onClick={handleFilterForm} className="w-full py-2.5 text-sm bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 font-medium shadow-lg hover:shadow-xl transition-all transform hover:scale-105">Apply Filters</button>
      </div>

      <div className="flex-1 py-4 px-5">
        <h1 className="text-xl font-bold mb-4 text-gray-700">Filtered Products</h1>

        <div className="bg-white p-3 shadow-1 mb-4 rounded-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex gap-1 bg-gray-100 p-0.5 rounded-lg">
                <button onClick={() => setViewMode("grid")} className={`p-1.5 rounded-lg transition-all ${viewMode === "grid" ? "bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-md" : "bg-transparent text-gray-600 hover:bg-white"}`}>
                  <Grid3x3 size={18} />
                </button>
                <button onClick={() => setViewMode("list")} className={`p-1.5 rounded-lg transition-all ${viewMode === "list" ? "bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-md" : "bg-transparent text-gray-600 hover:bg-white"}`}>
                  <List size={18} />
                </button>
              </div>

              <span className="text-sm text-gray-600">Showing 40 items.</span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-gray-700">Sort By:</span>
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="px-3 py-1.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent text-sm bg-white shadow-sm hover:shadow-md transition-all">
                <option value="name-az">Name (A - Z)</option>
                <option value="name-za">Name (Z - A)</option>
                <option value="price-low">Price (Low to High)</option>
                <option value="price-high">Price (High to Low)</option>
              </select>
            </div>
          </div>
        </div>

        
          <div className={`mb-4 grid gap-4 ${viewMode === "grid" ? "grid-cols-4" : "grid-cols-2"}`}>
            {/* {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className={`border border-gray-200 rounded-xl p-3 bg-gradient-to-br from-white to-gray-50 hover:shadow-xl transition-all transform hover:scale-105 ${viewMode === "list" ? "flex gap-3" : ""}`}>
                <div className="bg-gradient-to-br from-blue-100 to-indigo-100 rounded-lg mb-2" style={{ paddingBottom: "100%" }}></div>
                <div className="flex-1">
                  <div className="h-3 bg-gradient-to-r from-gray-200 to-gray-300 rounded mb-1.5"></div>
                  <div className="h-2.5 bg-gradient-to-r from-gray-200 to-gray-300 rounded w-2/3"></div>
                </div>
              </div>
            ))} */}
            {renderProducts(productsList)}
            
          </div>

          {hasMore && <div ref={targetRef}><GridLoader type='grid' classes='h-[300px] rounded-lg' count={4} /></div>}
            
          {hasMore || <NoContent label="No more Products Found." />} 
      </div>
    </div>
  );
}