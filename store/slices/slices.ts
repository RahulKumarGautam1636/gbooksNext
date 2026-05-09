// @ts-nocheck
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { requestStatusHandlers } from './statusHandler';
import axios from 'axios';
import { baseUrl, defaultId, dummyUser, rent, TAKEHOME_AGRO } from '@/constants';
// import { getCategoryRequiredFieldsOnly, getRequiredFields, uType } from '@/components/utils';
import { getQueryParams } from '@/lib/queryUtils';

// Redefining these just to overcome circular imports. ---------------------------------------------------------

const getRequiredFields = (list=[]) => {
  return list.map((i: any) => ({ 
    PTR: i.PTR,
    AutoId: i.AutoId,
    Category: i.Category, 
    CategoryName: i.CategoryName, 
    SubCategoryId: i.SubCategoryId,
    CompanyId: i.CompanyId,
    Description: i.Description, 
    DepartmentId: i.DepartmentId,
    Discount: i.Discount,
    DiscountPer: i.DiscountPer,
    EXPDate: i.EXPDate,
    ItemId: i.ItemId, 
    ItemMRP: i.ItemMRP, 
    PackSizeId: i.PackSizeId,
    ItemPackSizeList: i.ItemPackSizeList, 
    SRate: i.SRate, 
    StockQty: i.StockQty, 
    GroupName: i.GroupName, 
    Parent: i.Parent, 
    ParentDesc: i.ParentDesc, 
    Technicalname: i.Technicalname,
    sv_CostId: i.sv_CostId, 
    itemmstr: i.itemmstr, 
    LocationId: i.LocationId, 
    ManufacturBY: i.ManufacturBY,
    Unit: i.Unit,
    UnitName: i.UnitName,
    IsVisible: i.IsVisible, 
    ItemCode: i.ItemCode, 
    ItemImageURL: i.ItemImageURL,    
    CGST: i.CGST,
    SGST: i.SGST,
    IGST: i.IGST, 
    CGSTRATE: i.CGSTRATE, 
    SGSTRATE: i.SGSTRATE,
    IGSTRATE: i.IGSTRATE, 
    Specification: i.Specification || '', 

    LocationName: i.LocationName || '',
    LocationItemId: i.LocationItemId,
    count: 1,
  }));
}

const getCategoryRequiredFieldsOnly = (list) => {

  return list.map(i => ({ 
    Parent: i.Parent,
    ParentDesc: i.ParentDesc,
    Text: i.ParentDesc,
    Value: String(i.Parent),
    ImageURL: i.ImageURL
  }));
}

const uType = { 
  MARKETBY: { title: 'MARKETBY', level: 55, description: 'Marketing Executive'}, 
  SALESPOINT: { title: 'SALESPOINT', level: 56, description: 'Sales Executive'},
  DOCTOR: { title: 'DOCTOR', level: 57, description: 'Doctor'}, 
  PROVIDER: { title: 'PROVIDER', level: 58, description: 'Provider'}, 
  REFERER: { title: 'PROVIDER', level: 58, description: 'Provider'},            // Not a mistake. REFERER is also a provider.
  COLLECTOR: { title: 'COLLECTOR', level: 59, description: 'Collector'},
  POLYCLINIC: { title: 'POLYCLINIC', level: 465464, description: 'Polyclinic'}, 
  
  PATIENT: { title: 'PATIENT', level: 60, description: 'Patient'}, 
  RETAILER: { title: 'RETAILER', level: 60, description: 'Retailer'},
  CUSTOMER: { title: 'CUSTOMER', level: 60, description: 'Customer'},
};

// Redefining these just to overcome circular imports. ---------------------------------------------------------

const CID = getQueryParams('CID');
const BedId = getQueryParams('BedId');
const deptId = getQueryParams('opdDeptId');

type UserTypeKey = keyof typeof uType;

export type UserState = Record<string, any> & {
  UserFullName: string;
  UserType: UserTypeKey;
  UserId: number;
  MemberId: number;
};

type MembersPayload = Record<string, any>;

type ModalPayload = {
  name: string;
  state: boolean;
  data?: unknown;
};

type CompaniesState = {
  list: any[];
  selected: Record<string, any>;
  status: string;
  error: string | null;
  currentRequestId?: unknown;
};

type MembersState = {
  membersList: any[];
  selectedMember: Record<string, any>;
  status: string;
  error: string | null;
};

type CompanyState = {
  info: Record<string, any>;
  vType: string;
  status: string;
  error: string | null;
};

const initialUserState: UserState = {
  UserFullName: '',
  UserType: 'PATIENT',
  UserId: 0,
  MemberId: 0,
};

const initialCompaniesState: CompaniesState = { list: [], selected: {}, status: 'loading', error: null, currentRequestId: undefined };

const initialMembersState: MembersState = { membersList: [], selectedMember: {}, status: 'loading', error: null };

const initialCompanyState: CompanyState = { info: {}, vType: '', status: 'loading', error: null };

const compCodeSlice = createSlice({
  name: 'compCode',
  initialState: CID || 'FFCeIi27FQMTNGpatwiktw==', // 'KuZ/n6rq%2BWwPTGNkjeF4xw==',  // 'WUnfjiDjOBWdyQyZ9zb02w==', // 'ji4C/%2BQbn%2BBofLeoFG9clw==', // 'yFObpUjTIGhK9%2B4bFmadRg==', //  '5KR8RKKh%2BtHG4iszAzAjJQ==',
  reducers: {
    setCompCode: (state, action: PayloadAction<string>) => {
      state = action.payload;
    },
  },
});

export const { setCompCode } = compCodeSlice.actions;
const compCodeReducer = compCodeSlice.reducer;

const loginSlice = createSlice({
  name: 'login',
  initialState: false,
  reducers: {
    setLogin: (state, action: PayloadAction<boolean>) => {
      return action.payload;
    },
  },
});

export const { setLogin } = loginSlice.actions;
const loginReducer = loginSlice.reducer;

const appLoadingSlice = createSlice({
  name: 'loading',
  initialState: false,
  reducers: {
    setAppLoading: (state, action: PayloadAction<boolean>) => {
      return action.payload;
    },
  },
});

export const { setAppLoading } = appLoadingSlice.actions;
const appLoadingReducer = appLoadingSlice.reducer;

const userSlice = createSlice({
  name: 'user',
  initialState: initialUserState,
  reducers: {
    setUser: (state, action: PayloadAction<Partial<UserState> & Record<string, unknown>>) => {
      return { ...initialUserState, ...action.payload };
    },
  },
});

export const { setUser } = userSlice.actions;
const userReducer = userSlice.reducer;

export const getCompanies = createAsyncThunk(
  'auth/getCompanies',
  async (params: any, { dispatch, rejectWithValue, getState }) => {
    try {              
      const res = await axios.get(`${baseUrl}/api/CompMast/Get?CID=${params.companyCode}&UID=${params.userId}`);
        if (res.status === 200) {  
          let parentCompany = res.data.find((i: any) => i.EncCompanyId === params.companyCode);                                                                                                            
          return { list: res.data, selected: parentCompany };        
        } else {
          throw new Error('Login failed');
      }
    } catch (err: any) {
      return rejectWithValue(err.message || 'Something went wrong');
    }
  }
);

const companiesSlice = createSlice({
  name: 'companies',
  initialState: initialCompaniesState,
  reducers: {
    setCompanies: (state, action: any) => {
      Object.assign(state, action.payload);
    },
  },
  extraReducers: (builder) => {
    requestStatusHandlers(builder, getCompanies, {
      onSuccess: (state: any, action: any) => {
        Object.assign(state, action.payload);            // Additional logic after successful fetch
      },
    });
  },
});

export const { setCompanies } = companiesSlice.actions;
const companiesReducer = companiesSlice.reducer;

export const getCompanyDetails = createAsyncThunk(
  'auth/getCompanyDetails',
  async (params: any, { dispatch, rejectWithValue, getState }) => {
    try {              
      const res = await axios.get(`${baseUrl}/api/CompMast/GetCompDetails?CID=${params.compCode}&LOCID=${params.locationId}`, {});
      if (res.data.COMPNAME && res.data.EncCompanyId) {  
        // return { info: res.data, vType: '' };
        let vertical = ''
        if (rent) {
          dispatch(setLocation({ required: false, LocationId: 1293 }))
          return { info: res.data, vType: 'rent' }
        } else if (res.data.VerticleType === 'RESTAURANT' || res.data.VerticleType === 'HOTEL' || res.data.VerticleType === 'RESORT') {
          dispatch(setLocation({ required: false, LocationId: res.data.LocationId }))
        } else if (res.data.VerticleType === 'ErpPharma' || res.data.VerticleType === 'ErpManufacturing') {
          if (params.compCode === TAKEHOME_AGRO) {
            vertical = 'agro'                    
          } else if (res.data.VerticleType === 'ErpPharma') {
            dispatch(setPrescription({ required: true }))
            vertical = res.data.VerticleType 
          } else {  
            vertical = res.data.VerticleType      
          }
          return { info: res.data, vType: vertical };
        } 
        if (params.compCode === defaultId) {
          dispatch(setPrescription({ required: true }))
        }
        vertical = res.data.VerticleType          
        if (!params.locationId) {                                     
          dispatch(setLocation({ LocationId: res.data.LocationId }))
        } 
        return { info: res.data, vType: vertical }              
      } else {
        throw new Error('Invalid Company ! Please try later.');
      }
    } catch (err: any) {
      return rejectWithValue(err.message || 'Something went wrong please Refresh or try after some time.');
    }
  }
);

const companySlice = createSlice({
  name: 'company',
  initialState: initialCompanyState,
  reducers: {
    setCompany: (state, action: any) => {
      Object.assign(state, action.payload);
    },
  },
  extraReducers: (builder) => {
    requestStatusHandlers(builder, getCompanyDetails, {
      onSuccess: (state: any, action: any) => {
        Object.assign(state, action.payload);
      },
    });
  },
});

export const { setCompany } = companySlice.actions;
const companyReducer = companySlice.reducer;


export const getDepartments = createAsyncThunk(
  'auth/getDepartments',
  async (params: any, { dispatch, rejectWithValue }) => {
    try {              
      const res = await axios.get(`${baseUrl}/api/Values/Get?CID=${params.companyCode}&P1=0`);
        if (res.status === 200) {                                                             
          const depts = res.data.map((i: any) => ({Description: i.Description, SubCode: i.SubCode}));   
          const selectedDept = depts.find((i: any) => String(i.SubCode) === String(deptId));                                         
          return { list: depts, selected: deptId ? selectedDept : depts[0] };        
        } else {
          throw new Error('Fetching Departments failed');
      }
    } catch (err: any) {
      return rejectWithValue(err.message || 'Something went wrong');
    }
  }
);

const deptsSlice = createSlice({
  name: 'departments',
  initialState: { list: [], selected: {}, status: 'loading', error: null },
  reducers: {
    setDepts: (state, action: any) => {
      Object.assign(state, action.payload);
    },
  },
  extraReducers: (builder) => {
    requestStatusHandlers(builder, getDepartments, {
      onSuccess: (state: any, action: any) => {
        Object.assign(state, action.payload);
      },
    });
  },
});

export const { setDepts } = deptsSlice.actions;
const deptsReducer = deptsSlice.reducer;

export const getMenuPermissions = createAsyncThunk(
  'auth/getMenuPermissions',
  async (params: any, { dispatch, rejectWithValue }) => {
    try {              
      const res = await axios.get(`${baseUrl}/api/DashBoard/Get?UserId=0&CID=${params.companyCode}&Location=0&RoleId=0&dtfrStr=${new Date().toLocaleDateString('en-TT')}&dttoStr=${new Date().toLocaleDateString('en-TT')}`);
      if (res.status === 200) {  
        const departments = res.data?.PatientRegList?.map((i: any) => ({ DeptId: i.DeptId, DeptCategory: i.DeptCategory, Department: i.Department }));                                                
        return { departments: departments };        
      } else {
        throw new Error('Fetching Departments failed');
      }
    } catch (err: any) {
      return rejectWithValue(err.message || 'Something went wrong');
    }
  }
);

const menuSlice = createSlice({
  name: 'menu',
  initialState: { departments: [], status: 'loading', error: null },
  reducers: {
    setMenu: (state, action: any) => {
      Object.assign(state, action.payload);
    },
  },
  extraReducers: (builder) => {
    requestStatusHandlers(builder, getMenuPermissions, {
      onSuccess: (state: any, action: any) => {
        Object.assign(state, action.payload);
      },
    });
  },
});

export const { setMenu } = menuSlice.actions;
const menuReducer = menuSlice.reducer;

const initAppnData = {     
  docCompId: "", selectedAppnDate: "",                                                                                                  
  doctor: { Name: "", SpecialistDesc: "", Qualification: "", RegMob1: "", PartyCode: 0},
  slot: { AppointDate: '', AppTime: '', TimeSlotId: null, companyId: '' }
}
const appnDataSlice = createSlice({
  name: 'appnData',
  initialState: initAppnData,
  reducers: {
    setAppnData: (state, action: PayloadAction<Record<string, any>>) => {
      return Object.assign({}, state, action.payload);
    },
    dumpAppnData: () => {
      return initAppnData;
    }
  }
});

export const { setAppnData, dumpAppnData } = appnDataSlice.actions;
const appnReducer = appnDataSlice.reducer;

export const getMembers = createAsyncThunk(
  'auth/getMembers',
  async (params: any, { dispatch, rejectWithValue, getState }) => {
    const user = getState().user;
    const compCode = getState().compCode;
    if (!user.UserId) return rejectWithValue('User not logged in');
    try {              
      const res = await axios.get(`${baseUrl}/api/member/Get?UserId=${user.UserId}&CID=${compCode}`, {});
      if (res.data) {
          const parentMember = res.data.AccPartyMemberMasterList.find((i: any) => i.MemberId === user.MemberId);
          if (parentMember) {
            return {membersList: res.data.AccPartyMemberMasterList, selectedMember: parentMember};
          } else {
            alert('Error, No parent member found');
            return {membersList: res.data.AccPartyMemberMasterList};
          }
      }
    } catch (err: any) {
      return rejectWithValue(err.message || 'Something went wrong');
    }
  }
);

const membersSlice = createSlice({
  name: 'appnData',
  initialState: initialMembersState,
  reducers: {
    setMembers: (state, action: PayloadAction<MembersPayload>) => {
      Object.assign(state, action.payload);
    },
  },
  extraReducers: (builder) => {
    requestStatusHandlers(builder, getMembers, {
      onSuccess: (state: any, action: any) => {
        Object.assign(state, action.payload);
      },
    });
  },
});

export const { setMembers } = membersSlice.actions;
const membersReducer = membersSlice.reducer;


const modalsSlice = createSlice({
  name: 'modals',
  initialState: {     
    BOOK_OPD: { state: false, data: "" },
    BOOK_TEST: { state: false, data: "" },
    APPN_SUCCESS: { state: false, data: "" },
    COMPANIES: { state: false, data: '' },
    MEMBERS: { state: false, data: '' },
    LOGIN: { state: false, data: { type: uType.PATIENT } },
    APPN_DETAIL: { state: false, data: '' },
    TEST_DETAIL: { state: false, data: '' },
    DEPTS: { state: false, data: '' },
    PRESC: { state: false, data: '' },
    LOCATIONS: { state: false, data: '' },
    ADD_MEMBER: { state: false, data: '' },
    TABLE_SELECTION: { state: false, data: '' },
    SAMPLE_COLLECTION: { state: false, data: '' },
    LINK_SHARE_MODAL: { state: false, data: '' },
  },
  reducers: {
    setModal: (state, action: PayloadAction<ModalPayload>) => {
      return {...state, [action.payload.name]: {state: action.payload.state, data: action.payload.data || { type: uType.PATIENT }}}      // state[action.payload.name].data
    },
  }
});

export const { setModal } = modalsSlice.actions;
const modalsReducer = modalsSlice.reducer;

const cartSlice = createSlice({
  name: 'cart',
  initialState: {} as Record<string, any>,
  reducers: {
    addToCart: (state, action: any) => {
      const item = action.payload;
      return {...state, [item.LocationItemId]: item }
    },
    removeFromCart: (state, action: any) => {
      const id = action.payload;
      delete state[id]
    },
    dumpCart: (action: any) => {
      return {}
    }
  }
});

export const { addToCart, removeFromCart, dumpCart } = cartSlice.actions;
const cartReducer = cartSlice.reducer;

let LID = 0;

const getUserLocation = () => {
  if (LID) return { LocationId: LID };
  return { 
    LocationId: 0,
    // LocationId: 1293, // 1298, // 1293, 
    // required: true, 
    // LocationName: 'Healthbuddy Kalyani Pharmacy', 
    // Address: 'B-07/08(S), B-7, Ward No-10, Ground Floor Central Park, Kalyani-Nadia 741235', 
    // StateDesc: 'West Bengal', 
    // StateCode: '19', 
    // PIN: '741235', 
    // Area: 'Kalyani' 
  };
}

const appDataSlice = createSlice({
  name: 'APP_DATA',
  initialState: { 
    // baseUrl: baseUrl,
    focusArea: '0',
    location: getUserLocation(),
    prescription: { required: false, patient: { docName: '', docAddress: '', docPartyCode: 0 }, file: { name: '', src: '', extn: '' } },
    restaurant: { table: { BedId: BedId || '', } },
    businessType: { Description: '', CodeValue: '', CodeId: '' },
    userRegType:
                  { CodeId: 43198, Description: 'Customer', CodeValue: 'Customer', for: 'B2C / Patient' },
                  // { CodeId: 43194, Description: 'Retailer', CodeValue: 'Retailer', for: 'B2B / Retailer' },
                  // { CodeId: 43195, Description: 'Strategic Partner', CodeValue: 'SP', for: 'Doctor' },
                  // { CodeId: 43196, Description: 'Master Partner', CodeValue: 'MP', for: 'Referrer' },
                  // { CodeId: 43197, Description: 'Associate Partner', CodeValue: 'AP', for: 'Provider' },
                  // { CodeId: 43352, Description: 'Market By', CodeValue: 'MarketBy', for: 'Marketing Executive' },
    memberCard: { Name: '', CableCardNo: '', DeActivateFromDate: '', DeActivateToDate: '', AgreementType: '' }
  },
  reducers: {
    setLocation: (state, action: any) => {
      state.location = action.payload;
      return state;
    },
    setPrescription: (state, action: any) => {
      state.prescription = { ...state.prescription, ...action.payload };
      return state;
    },
    setRestaurant: (state, action: any) => {
      state.restaurant = { ...state.restaurant, ...action.payload };
      return state;
    },
    setBusinessType: (state, action: any) => {
      state.businessType = { ...state.businessType, ...action.payload };
      return state;
    },
    setUserRegType: (state, action: any) => {
      state.userRegType = { ...state.userRegType, ...action.payload };
      return state;
    }, 
    setMemberCard: (state, action: any) => {
      state.memberCard = action.payload;
      return state;
    },    
  }
});

export const { setLocation, setPrescription, setRestaurant, setBusinessType, setUserRegType, setMemberCard } = appDataSlice.actions;
const appDataReducer = appDataSlice.reducer;

export const getCategories = createAsyncThunk(
  'auth/getCategories',
  async (params: any, { dispatch, rejectWithValue, getState }) => {
    try {              
      const getCategories = async () => {         
        const res = await axios.get(`${baseUrl}/api/Pharma/GetCatSubCat?CID=${params.compCode}&LOCID=${params.locationId}&CategoryId=0&ParentId=0`);
        if (res.status === 200) {
          const categories = getCategoryRequiredFieldsOnly(res.data.LinkCategoryList);
          return { loading: false, LinkCategoryList: categories, LinkSubCategoryList: res.data.LinkSubCategoryList }
        }
      }
      const categories = await getCategories();
      return categories
    } catch (err: any) {
      return rejectWithValue(err.message || 'Something went wrong');
    }
  }
);

export const getProducts = createAsyncThunk(
  'auth/getProducts',
  async (params: any, { dispatch, rejectWithValue, getState }) => {
    try {              
      const getProducts = async () => {         
        const res = await axios.get(`${baseUrl}/api/Pharma/GetCatItemsWithBrand?CID=${params.compCode}&LOCID=${params.locationId}`);
        if (res.status === 200) {
          const products = getRequiredFields(res.data.itemMasterCollection);
          return { loading: false, itemMasterCollection: products, ItemBrandList: res.data.ItemBrandList }
        }
      }
      const products = await getProducts();
      return products
    } catch (err: any) {
      return rejectWithValue(err.message || 'Something went wrong');
    }
  }
);

const siteDataSlice = createSlice({
  name: 'siteData',
  initialState: { 
    categories: {loading: true, error: '', LinkCategoryList: [], LinkSubCategoryList: []},
    products: {loading: true, error: '', itemMasterCollection: [], ItemBrandList: []}
  },
  reducers: {
    setSiteCategories: (state, action: any) => {
      state = Object.assign(state, action.payload);
    },
    setSiteProducts: (state, action: any) => {
      state = Object.assign(state, action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getCategories.pending, (state) => {
        state.categories.loading = true;
        state.categories.error = '';
      })
      .addCase(getCategories.fulfilled, (state, action) => {
        state.categories = {
          loading: false,
          error: '',
          ...action.payload
        };
      })
      .addCase(getCategories.rejected, (state, action) => {
        state.categories.loading = false;
        state.categories.error = action.payload || action.error.message;
      });

    builder
      .addCase(getProducts.pending, (state) => {
        state.products.loading = true;
        state.products.error = '';
      })
      .addCase(getProducts.fulfilled, (state, action) => {
        state.products = {
          loading: false,
          error: '',
          ...action.payload
        };
      })
      .addCase(getProducts.rejected, (state, action) => {
        state.products.loading = false;
        state.products.error = action.payload || action.error.message;
      });
  },
});

export const { setSiteProducts } = siteDataSlice.actions;
const siteDataReducer = siteDataSlice.reducer;

const isMobileSlice = createSlice({
  name: 'is_mobile',
  initialState: false,
  reducers: {
    setMobile: (state, action: PayloadAction<boolean>) => {
      return action.payload;
    },
  },
});

export const { setMobile } = isMobileSlice.actions;
const isMobileReducer = isMobileSlice.reducer;



// export const fetchUserAndPosts = () => async (dispatch, getState) => {     // ⭐⭐⭐ dispatch action and use it's result to do anything immedeately.
//   const userResult = await dispatch(fetchUser());

//   if (fetchUser.fulfilled.match(userResult)) {
//     const userId = userResult.payload.id;
//     await dispatch(fetchUserPosts(userId));
//   } else {
//     return thunkAPI.rejectWithValue('Failed to fetch user');
//   }
// };


export default compCodeReducer;
export { 
  loginReducer, 
  userReducer, 
  companiesReducer, 
  deptsReducer, 
  appnReducer, 
  membersReducer, 
  modalsReducer,
  cartReducer,
  appDataReducer,
  companyReducer,
  siteDataReducer,
  appLoadingReducer,
  isMobileReducer,
  menuReducer,
}